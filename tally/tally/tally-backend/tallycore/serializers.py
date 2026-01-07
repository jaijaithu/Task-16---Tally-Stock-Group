from rest_framework import serializers
from tallycore.models import *
import json

class ListofGroupsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ListofGroups
        fields = '__all__'

class SlabRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = SlabRate
        fields = '__all__'   

class ClassificationSerializer(serializers.ModelSerializer):
    slab_rate = SlabRateSerializer(
        many=True,
        source="slab_rates",   # ✅ from related_name
        required=False
    )

    class Meta:
        model = Classification
        fields = "__all__"

    def validate(self, attrs):
        gst_rate_source = attrs.get("gst_rate_source")
        slab_rate = self.initial_data.get("slab_rate")

        # Only validate when user specifies slab rates manually
        if gst_rate_source == "Specify Slab Based Rates":
            if not slab_rate or len(slab_rate) == 0:
                raise serializers.ValidationError({
                    "slab_rate": "Slab rates are required when GST rate source is 'Specify Slab Based Rates'."
                })

        return attrs

    def create(self, validated_data):
        slab_rates = validated_data.pop("slab_rates", [])

        classification = Classification.objects.create(**validated_data)

        for slab in slab_rates:
            SlabRate.objects.create(
                classification=classification,
                **slab
            )

        return classification

class StockGroupSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = StockGroup
        fields = '__all__'

class TdsNatureOfPaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = TdsNatureOfPayment
        fields = '__all__'

    def validate_rate_individual_huf(self,value):
        if value in ('', None):
            return None
        return value
    
    def validate_rate_deductee(self, value):
        if value in ('', None):
            return None
        return value
    
    def validate_thersholdLimit(self, value):
        if value in ('',None):
            return None
        return value
    
class TDSDetailSerialiser(serializers.ModelSerializer):
    class Meta:
        model = TdsDetails
        fields = '__all__'

class TDSDetailsHistorySerialiser(serializers.ModelSerializer):
    class Meta:
        model = TdsDetailsHistory
        fields = '__all__'
