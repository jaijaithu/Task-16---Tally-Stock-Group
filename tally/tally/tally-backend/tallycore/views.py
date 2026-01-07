from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.hashers import check_password
from .models import Registration, ListofGroups
from django.utils import timezone
from .serializers import *



@api_view(['POST'])
def user_registration(request):
    data = request.data
    full_name = data.get('full_name')
    phone = data.get('phone')
    email = data.get('email')
    password = data.get('password')

    if not all([full_name, phone, email, password]):
        return Response({"error": "All fields are required."}, status=status.HTTP_400_BAD_REQUEST)

    if Registration.objects.filter(email=email).exists():
        return Response({"error": "Email already registered."}, status=status.HTTP_400_BAD_REQUEST)

    if Registration.objects.filter(phone=phone).exists():
        return Response({"error": "Phone number already registered."}, status=status.HTTP_400_BAD_REQUEST)

    user = Registration.objects.create(
        full_name=full_name,
        phone=phone,
        email=email,
        password=password
    )

    return Response({"message": "Registration successful!"}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
def user_login(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return Response({"error": "Email and password required."}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = Registration.objects.get(email=email)
    except Registration.DoesNotExist:
        return Response({"error": "Invalid credentials."}, status=status.HTTP_400_BAD_REQUEST)

    if not user.verify_password(password):
        return Response({"error": "Invalid credentials."}, status=status.HTTP_400_BAD_REQUEST)

    user.last_login = timezone.now()
    user.save(update_fields=['last_login'])

    return Response({
        "message": "Login successful",
        "user_id": user.id,
        "email": user.email,
        "last_login": user.last_login
    }, status=status.HTTP_200_OK)

# JJ
@api_view(['GET'])
def get_list_of_group(request):
    try:
        group = StockGroup.objects.all()
        serializers = StockGroupSerializer(group, many=True)
        return Response({'data':serializers.data}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
@api_view(['POST'])
def create_list_of_group(request):

    try:
        name = request.data.get('name')
        under = request.data.get('under')
        should_qty = request.data.get('should_qty')
        hsn_source = request.data.get('hsn_source')
        hsn_code = request.data.get('hsn_code')
        hsn_description = request.data.get('hsn_description')
        gst_rate_source = request.data.get('gst_rate_source')
        hsn_gst_classification_id = request.data.get('hsn_gst_classification_id')
        gst_classification_id = request.data.get('gst_classification_id')
        taxability_type = request.data.get('taxability_type')
        gst_rate = request.data.get('gst_rate')
        slab_rate_ids = request.data.get('slab_rate', [])

        # ---------------------------------------
        # FIX 1: Convert slab_rate to list
        # ---------------------------------------
        if isinstance(slab_rate_ids, str) or isinstance(slab_rate_ids, int):
            slab_rate_ids = [slab_rate_ids]

        # ---------------------------------------
        # FIX 2: Convert should_qty to boolean
        # ---------------------------------------
        if isinstance(should_qty, str):
            should_qty = should_qty.lower() == "true"

        # ---------------------------------------
        # FIX 3: Remove % if present
        # ---------------------------------------
        if isinstance(gst_rate, str):
            gst_rate = gst_rate.replace('%','')
            gst_rate = gst_rate.strip()

        # ---------------------------------------
        # FIX 4: conver to decimal
        # ---------------------------------------
        if gst_rate:
            gst_rate = float(gst_rate)

        # ---------------------------------------
        # FIX 5: Required field validation
        # ---------------------------------------
        if not name:
            return Response({'message': 'List of group name is required'}, 
                            status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # NEW FIX: Default "Primary" if empty
        # ---------------------------------------
        if not under or under == "" or under == "null":
            under = "Primary"

        # ---------------------------------------
        # FIX 4: Validate gst_classification
        # ---------------------------------------
        gst_classification = None
        if gst_classification_id:
            try:
                gst_classification = Classification.objects.get(id=gst_classification_id)
            except Classification.DoesNotExist:
                return Response({'message': 'Invalid gst_classification id'},
                                status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # FIX 5: Validate hsn_gst_classification
        # ---------------------------------------
        hsn_gst_classification = None
        if hsn_gst_classification_id:
            try:
                hsn_gst_classification = Classification.objects.get(id=hsn_gst_classification_id)
            except Classification.DoesNotExist:
                return Response({'message': 'Invalid hsn_gst_classification id'},
                                status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # CREATE ENTRY
        # ---------------------------------------
        create_list = StockGroup.objects.create(
            name=name,
            under=under,   # <-- PRIMARY is saved here
            should_qty=should_qty,
            hsn_source=hsn_source,
            hsn_code=hsn_code,
            hsn_description=hsn_description,
            gst_rate_source=gst_rate_source,
            hsn_gst_classification=hsn_gst_classification,
            gst_classification=gst_classification,
            taxability_type=taxability_type,
            gst_rate=gst_rate,
        )

        # ---------------------------------------
        # FIX 5: M2M safely
        # ---------------------------------------
        if slab_rate_ids:
            create_list.slab_rate.set(slab_rate_ids)

        return Response({
            'id': create_list.id,
            'name': create_list.name,
            'under': create_list.under,
            'should_qty': create_list.should_qty,
            'hsn_source': create_list.hsn_source,
            'hsn_code': create_list.hsn_code,
            'hsn_description': create_list.hsn_description,
            'gst_rate_source': create_list.gst_rate_source,
            'hsn_gst_classification': create_list.hsn_gst_classification.id if create_list.hsn_gst_classification else None,
            'gst_classification': create_list.gst_classification.id if create_list.gst_classification else None,
            'taxability_type': create_list.taxability_type,
            'gst_rate': create_list.gst_rate,
            'slab_rate': list(create_list.slab_rate.values_list('id', flat=True))
        }, status=status.HTTP_201_CREATED)

    except Exception as e:
        import traceback
        traceback.print_exc()
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def get_list_of_classification(request):
    try:
        classification = Classification.objects.all()
        serializers =ClassificationSerializer(classification, many=True)
        return Response({'data':serializers.data}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def create_list_of_classification(request):
    try:
        data = {
            "name": request.data.get('name'),
            "hsn_source": request.data.get('hsn_source'),
            "hsn_code": request.data.get('hsn_code'),
            "hsn_description": request.data.get('hsn_description'),
            # "hsn_gst_classification": request.data.get('hsn_gst_classification'),
            "gst_rate_source": request.data.get('gst_rate_source'),
            "gst_classification": request.data.get('gst_classification'),  # <-- ID
            "gst_rate": request.data.get('gst_rate'),
            'slab_rate': request.data.get('slab_rate'),
        }

        serializer = ClassificationSerializer(data=data)

        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Created successfully"}, status=201)

        return Response(serializer.errors, status=400)

    except Exception as e:
        return Response({"error": str(e)}, status=500)

@api_view(['POST'])
def create_slab_gst_rate(request):
    slabs = request.data.get('slabs', [])
    classification = request.data.get('classification', None)

    saved_slabs = []

    try:
        for item in slabs:
            data = {
                "classification": classification,
                "greater_than": item.get("greater_than"),
                "rate_upto": item.get("rate_upto"),
                "taxability": item.get("taxability_type"),
                "gst_rate": item.get("gst_rate"),
            }

            serializer = SlabRateSerializer(data=data)
            serializer.is_valid(raise_exception=True)
            serializer.save()

            saved_slabs.append(serializer.data)

        return Response({"data": saved_slabs}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

def clean_bool(value):
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.lower() in ['yes','true','1']
    return False

@api_view(['POST'])
def create_stock_group(request):
    try: 
        name = request.data.get('name')
        under = request.data.get('under')
        should_qty = clean_bool(request.data.get('should_qty'))
        hsn_source = request.data.get('hsn_source')
        hsn_source_details = request.data.get('hsn_source_details')
        hsn_code = request.data.get('hsn_code')
        hsn_description = request.data.get('hsn_description')
        gst_rate_source = request.data.get('gst_rate_source')
        gst_source_details = request.data.get('gst_source_details')
        hsn_gst_classification_id = request.data.get('hsn_gst_classification_id')
        gst_classification_id = request.data.get('gst_classification_id')
        taxability_type = request.data.get('taxability_type')
        gst_rate = request.data.get('gst_rate')
        slab_rate_ids = request.data.get('slab_rate', [])
        igst_rate = request.data.get('igst_rate')
        cgst_rate = request.data.get('cgst_rate')
        sgst_utgst_rate = request.data.get('sgst_utgst_rate')
        cess_valuation_type = request.data.get('cess_valuation_type')
        cess_rate_per_unit = request.data.get('cess_rate_per_unit')
        cess_rate_percentage = request.data.get('cess_rate_percentage')
        kerala_food_cess_rate = request.data.get('kerala_food_cess_rate')
        reverse_charge = clean_bool(request.data.get('reverse_charge'))
        input_tax_credit = clean_bool(request.data.get('input_tax_credit'))

        # ---------------------------------------
        # FIX 1: Convert slab_rate to list
        # ---------------------------------------
        if isinstance(slab_rate_ids,str) or isinstance(slab_rate_ids, int):
            slab_rate_ids = [slab_rate_ids]

        # ---------------------------------------
        # FIX 2: Convert should_qty to boolean
        # ---------------------------------------
        if isinstance(should_qty, str):
            should_qty = should_qty.lower() == 'true'

        # ---------------------------------------
        # FIX 3: Remove % if present
        # ---------------------------------------
        if isinstance(gst_rate, str):
            gst_rate = gst_rate.replace('%','')
            gst_rate = gst_rate.strip()

        if isinstance(igst_rate, str):
            igst_rate = igst_rate.replace('%','')
            igst_rate = igst_rate.strip()

        if isinstance(cgst_rate, str):
            cgst_rate = cgst_rate.replace('%','')
            cgst_rate = cgst_rate.strip()

        if isinstance(sgst_utgst_rate, str):
            sgst_utgst_rate = sgst_utgst_rate.replace('%','')
            sgst_utgst_rate = sgst_utgst_rate.strip()

        if isinstance(cess_rate_per_unit, str):
            cess_rate_per_unit = cess_rate_per_unit.replace('/unit','')
            cess_rate_per_unit = cess_rate_per_unit.strip()

        if isinstance(cess_rate_percentage, str):
            cess_rate_percentage = cess_rate_percentage.replace('%','')
            cess_rate_percentage =cess_rate_percentage.strip()

        if isinstance(kerala_food_cess_rate, str):
            kerala_food_cess_rate = kerala_food_cess_rate.replace('%','')
            kerala_food_cess_rate = kerala_food_cess_rate.strip()

        # ---------------------------------------
        # FIX 4: conver to decimal
        # ---------------------------------------
        if gst_rate:
            gst_rate = float(gst_rate)

        if igst_rate:
            igst_rate = float(igst_rate)

        if cgst_rate:
            cgst_rate = float(cgst_rate)

        if sgst_utgst_rate:
            sgst_utgst_rate = float(sgst_utgst_rate)

        if cess_rate_per_unit:
            cess_rate_per_unit = float(cess_rate_per_unit)

        if cess_rate_percentage:
            cess_rate_percentage = float(cess_rate_percentage)

        if kerala_food_cess_rate:
            kerala_food_cess_rate = float(kerala_food_cess_rate)

        # ---------------------------------------
        # FIX 5: Required field validation
        # ---------------------------------------
        if not name:
            return Response({'message':'List of group name is required'}, status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # NEW FIX: Default "Primary" if empty
        # ---------------------------------------
        if not under or under == "" or under == "null":
            under = "Primary"

        # ---------------------------------------
        # FIX 4: Validate gst_classification
        # ---------------------------------------
        gst_classification = None
        if gst_classification_id:
            try:
                gst_classification = Classification.objects.get(id=gst_classification_id)
            except Classification.DoesNotExist:
                return Response({'message': 'Invalid gst_classification id'},
                                status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # FIX 5: Validate hsn_gst_classification
        # ---------------------------------------
        hsn_gst_classification = None
        if hsn_gst_classification_id:
            try:
                hsn_gst_classification = Classification.objects.get(id=hsn_gst_classification_id)
            except Classification.DoesNotExist:
                return Response({'message': 'Invalid hsn_gst_classification id'},
                                status=status.HTTP_400_BAD_REQUEST)

        # ---------------------------------------
        # Cess Rate
        # ---------------------------------------
        if cess_valuation_type == 'quantity':
            cess_rate_per_unit = None
        
        elif cess_valuation_type == 'value':
            cess_rate_percentage = None

        else:
            cess_rate_percentage = None
            cess_rate_per_unit = None

        # ---------------------------------------
        # CREATE ENTRY
        # ---------------------------------------
        stock_group = StockGroup.objects.create(
            name=name,
            under=under,
            should_qty=should_qty,
            hsn_source=hsn_source,
            hsn_source_details=hsn_source_details,
            hsn_code=hsn_code,
            hsn_description=hsn_description,
            hsn_gst_classification=hsn_gst_classification,
            gst_classification=gst_classification,
            gst_source_details=gst_source_details,
            gst_rate_source=gst_rate_source,
            taxability_type=taxability_type,
            gst_rate=gst_rate,
            igst_rate=igst_rate,
            cgst_rate=cgst_rate,
            sgst_utgst_rate=sgst_utgst_rate,
            cess_valuation_type=cess_valuation_type,
            cess_rate_percentage=cess_rate_percentage,
            cess_rate_per_unit=cess_rate_per_unit,
            kerala_food_cess_rate=kerala_food_cess_rate,
            reverse_charge=reverse_charge,
            input_tax_credit=input_tax_credit,
        )

        # ManyToMany must be added after creation
        if slab_rate_ids:
            stock_group.slab_rate.set(slab_rate_ids)

        if slab_rate_ids:
            slab_rates = SlabRate.objects.filter(id__in=slab_rate_ids)
            stock_group.slab_rate.set(slab_rates)

        return Response({
            "id": stock_group.id,
            "name": stock_group.name,
            "under": stock_group.under,
            "should_qty": stock_group.should_qty,
            "hsn_source": stock_group.hsn_source,
            "hsn_source_details": stock_group.hsn_source_details,
            "hsn_code": stock_group.hsn_code,
            "hsn_description": stock_group.hsn_description,
            "gst_rate_source": stock_group.gst_rate_source,
            'hsn_gst_classification': stock_group.hsn_gst_classification.id if stock_group.hsn_gst_classification else None,
            'gst_classification': stock_group.gst_classification.id if stock_group.gst_classification else None,
            "taxability_type": stock_group.taxability_type,
            "gst_rate": stock_group.gst_rate,
            "slab_rate": list(stock_group.slab_rate.values_list("id", flat=True)),
            "igst_rate": stock_group.igst_rate,
            "cgst_rate": stock_group.cgst_rate,
            "sgst_utgst_rate": stock_group.sgst_utgst_rate,
            "cess_rate_per_unit": stock_group.cess_rate_per_unit,
            "cess_rate_percentage": stock_group.cess_rate_percentage,
            "kerala_food_cess_rate": stock_group.kerala_food_cess_rate,
            "cess_valuation_type": stock_group.cess_valuation_type,
            "reverse_charge": stock_group.reverse_charge,
            "input_tax_credit": stock_group.input_tax_credit,
        }, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def list_stock_group(request):
    try:
        groups = StockGroup.objects.all().values(
            'id',
            'name',
            'under',
            'should_qty',
            'hsn_source',
            'hsn_code',
            'hsn_description',
            'hsn_gst_classification',
            'gst_classification',
            'gst_rate_source',
            'gst_rate',
        )
        return Response({'data':list(groups)}, status=status.HTTP_200_OK)
    except Exception as e:
            return Response({"message": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def create_slab_gst_rate(request):
    slabs = request.data.get("slabs", [])

    created_objects = []

    for row in slabs:
        obj = StockSlabRate.objects.create(
            greater_than=row.get("greater_than"),
            rate_upto=row.get("rate_upto"),
            taxability_type=row.get("taxability_type"),

            igst_rate=row.get("igst_rate"),
            cgst_rate=row.get("cgst_rate"),
            sgst_utgst_rate=row.get("sgst_utgst_rate"),

            # ✔ UPDATED FIELD NAMES
            cess_valuation_type=row.get("cess_valuation_type"),
            cess_rate_percentage=row.get("cess_rate_percentage"),
            cess_rate_per_unit=row.get("cess_rate_per_unit"),

            kerala_flood_cess_rate=row.get("kerala_flood_cess_rate"),

            reverse_charge=True if row.get("reverse_charge") == "Yes" else False,
            input_tax_credit=True if row.get("input_tax_credit") == "Yes" else False
        )

        created_objects.append(obj.id)

    return Response(
        {"message": "Slab GST rate saved", "ids": created_objects},
        status=status.HTTP_201_CREATED
    )

@api_view(['GET'])
def get_tds_payment_details(request):
    try:
        tds_details = TdsNatureOfPayment.objects.all()
        serializers = TdsNatureOfPaymentSerializer(tds_details, many=True)
        return Response({'data':serializers.data}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error':str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
@api_view(['POST'])
def create_tds_payment_details(request):
    # for default_name in ["Any", "Undefined"]:
    #     TdsNatureOfPayment.objects.get_or_create(name=default_name)

    data = {
        'name' : request.data.get('name'),
        'section' : request.data.get('section'),
        'payment_code' : request.data.get('payment_code'),
        'remittance_code' : request.data.get('remittance_code'),
        'rate_individuals_huf' : request.data.get('rate_individuals_huf'),
        'rate_deductee' : request.data.get('rate_deductee'),
        'thresholdLimit' : request.data.get('thresholdLimit')
    }
    serializers = TdsNatureOfPaymentSerializer(data=data)

    if serializers.is_valid():
        serializers.save()
        return Response(
            {
                'message':'Tds Nature of Payment created successfully', 
                'data': serializers.data
            },
            status=status.HTTP_201_CREATED
        )
    return Response(
        {
            'data':serializers.errors,
        },
        status=status.HTTP_400_BAD_REQUEST
    )

@api_view(['POST'])
def create_tds_details(request):

    nature = request.data.get('nature_of_payment')
    data = {
        'nature_of_payment': nature if nature not in ['Any', 'Undefined'] else None
    }
    serializers = TDSDetailSerialiser(data=data)

    if serializers.is_valid():
        serializers.save()
        return Response(
            {
                'message':'Tds Nature of Payment created successfully', 
                'data': serializers.data
            },
            status=status.HTTP_201_CREATED
        )
    return Response(
        {
            'data':serializers.errors,
        },
        status=status.HTTP_400_BAD_REQUEST
    )

    
@api_view(['POST'])
def create_tds_details_history(request):

    date = request.data.get('applicable_from')
    nature = request.data.get('nature_of_payment')
    data = {
        'applicable_from': date,
        'nature_of_payment': nature if nature not in ['Any', 'Undefined'] else None
    }
    serializers = TDSDetailsHistorySerialiser(data=data)

    if serializers.is_valid():
        serializers.save()
        return Response(
            {
                'message':'Tds Nature of Payment created successfully', 
                'data': serializers.data
            },
            status=status.HTTP_201_CREATED
        )
    return Response(
        {
            'data':serializers.errors,
        },
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
def get_stock_slab_rate(request):
    latest_slab = (
        StockSlabRate.objects
        .order_by('-id')   # or '-created_at' if you have it
        .values(
            'id',
            'greater_than',
            'rate_upto',
            'taxability_type',
            'igst_rate',
            'cgst_rate',
            'sgst_utgst_rate',
            'cess_valuation_type',
            'cess_rate_percentage',
            'cess_rate_per_unit',
            'kerala_flood_cess_rate',
            'reverse_charge',
            'input_tax_credit'
        )
        .first()
    )

    if not latest_slab:
        return Response([])

    return Response([latest_slab])  # return as list for React table

@api_view(['GET'])
def get_tds_details(request):
    tds_detail = TdsNatureOfPayment.objects.all()
    serializers = TdsNatureOfPaymentSerializer(tds_detail,many=True,)
    return Response({"data": serializers.data}, status=status.HTTP_200_OK)