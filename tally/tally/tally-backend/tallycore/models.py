from django.db import models
from django.contrib.auth.hashers import make_password, check_password

class Registration(models.Model):
    full_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    last_login = models.DateTimeField(blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.password.startswith('pbkdf2_sha256$'):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)

    def verify_password(self, raw_password):
        return check_password(raw_password, self.password)

    def __str__(self):
        return self.email

class ListofGroups(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=128)

    def __str__(self):
        return self.name

class CostCategory(models.Model):
    name = models.CharField(max_length=100)
    allocate_revenue_items = models.BooleanField(default=True)
    allocate_non_revenue_items = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class CostCentre(models.Model):
    name = models.CharField(max_length=100)
    cost_category = models.ForeignKey("CostCategory", on_delete=models.CASCADE)
    under = models.ForeignKey("ListofGroups", on_delete=models.CASCADE)

    def __str__(self):
        return self.name
    
class BankName(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name
    
class CostCentreClass(models.Model):
    name = models.CharField(max_length=100)
    cost_category = models.ManyToManyField("CostCategory", blank=True)
    cost_centre = models.ManyToManyField("CostCentre", blank=True)

    def __str__(self):
        return self.name

class Currency(models.Model):
    symbol = models.CharField(max_length=10)
    formal_name = models.CharField(max_length=100)
    number_of_decimal_places = models.PositiveSmallIntegerField(default=2)
    show_amount_in_millions = models.BooleanField(default=False)
    suffix_symbol_to_amount = models.BooleanField(default=False)
    add_space_between_amount = models.BooleanField(default=False)
    word_amount_after_decimal = models.CharField(
        max_length=50, blank=True, null=True
    )
    decimal_places_for_amount = models.PositiveSmallIntegerField(default=2)

    def __str__(self):
        return f"{self.symbol} ({self.formal_name})"
    
class State(models.Model):
    name = models.CharField(max_length=255, unique=True)

    def __str__(self):
        return self.name

class Country(models.Model):
    name = models.CharField(max_length=255, unique=True)

    def __str__(self):
        return self.name
      
class Company(models.Model):
    data_path = models.CharField(max_length=255)
    name = models.CharField(max_length=255)
    mailing_name = models.CharField(max_length=255)
    address = models.TextField()
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, blank=True)
    country = models.ForeignKey(Country, on_delete=models.SET_NULL, null=True, blank=True)
    pincode = models.CharField(max_length=10)
    telephone = models.CharField(max_length=20)
    mobile = models.CharField(max_length=20)
    fax = models.CharField(max_length=20, null=True, blank=True)
    email = models.EmailField(null=True, blank=True)
    website = models.URLField(null=True, blank=True)
    base_currency_symbol = models.CharField(max_length=10)
    formal_name = models.CharField(max_length=255)
    financial_year_start = models.DateField()
    books_start_date = models.DateField()

    def __str__(self):
        return self.name

class Classification(models.Model):
    name = models.CharField(max_length=128, null=True, blank=True)
    hsn_source = models.CharField(max_length=128, null=True, blank=True)
    hsn_code = models.CharField(max_length=128, null=True, blank=True)
    hsn_description = models.CharField(max_length=128, null=True, blank=True)
    gst_rate_source = models.CharField(max_length=128, null=True, blank=True)
    gst_classification = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True)
    taxability_type = models.CharField(max_length=128, null=True, blank=True)
    gst_rate = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
   
class SlabRate(models.Model):
    classification = models.ForeignKey('Classification',on_delete=models.CASCADE,related_name='slab_rates', null=True, blank=True)
    greater_than = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    rate_upto = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    taxability = models.CharField(max_length=50, null=True, blank=True)
    gst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)  
      
class CompanyFeatures(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    maintain_accounts = models.BooleanField(default=False)
    enable_bill_wise_entry = models.BooleanField(default=False)
    enable_cost_centres = models.BooleanField(default=False)
    enable_interest_calculations = models.BooleanField(default=False)
    maintain_inventory = models.BooleanField(default=False)
    integrate_accounts_inventory = models.BooleanField(default=False)
    enable_multiple_price_levels = models.BooleanField(default=False)
    enable_batches = models.BooleanField(default=False)
    maintain_expiry_for_batches = models.BooleanField(default=False)
    enable_job_order_processing = models.BooleanField(default=False)
    enable_cost_tracking = models.BooleanField(default=False)
    enable_job_costing = models.BooleanField(default=False)
    use_discount_column = models.BooleanField(default=False)
    use_actual_billed_qty_columns = models.BooleanField(default=False)
    enable_gst = models.BooleanField(default=False)
    alter_gst_details = models.BooleanField(default=False)
    enable_tds = models.BooleanField(default=False)
    enable_tcs = models.BooleanField(default=False)
    enable_vat = models.BooleanField(default=False)
    enable_excise = models.BooleanField(default=False)
    enable_service_tax = models.BooleanField(default=False)
    enable_browser_access = models.BooleanField(default=False)
    enable_remote_access = models.BooleanField(default=False)
    maintain_payroll = models.BooleanField(default=False)
    enable_payroll_statutory = models.BooleanField(default=False)
    enable_payment_request = models.BooleanField(default=False)
    enable_multiple_address = models.BooleanField(default=False)
    mark_modified_vouchers = models.BooleanField(default=False)

    def __str__(self):
        return f"Features for {self.company.name}"
    

class GSTDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True, blank=True)  
    state = models.ForeignKey(State, on_delete=models.CASCADE, null=True, blank=True)
    registration_type = models.CharField(max_length=50, null=True)
    assessee_of_other_territory = models.BooleanField(default=False)
    gstin_uin = models.CharField(max_length=20, blank=True, null=True)
    periodicity_gstr1 = models.CharField(max_length=100, null=True)
    kerala_flood_cess = models.BooleanField(default=False)
    gst_username = models.CharField(max_length=50, blank=True, null=True)
    mode_of_filing = models.CharField(max_length=200, null=True)
    einvoice_applicable = models.BooleanField(default=False)
    einvoice_applicable_from = models.DateField(blank=True, null=True)
    invoice_bill_from_place = models.CharField(max_length=100, blank=True, null=True)
    ewaybill_applicable = models.BooleanField(default=False)
    ewaybill_applicable_from = models.DateField(blank=True, null=True)
    ewaybill_interstate = models.BooleanField(default=False)
    date = models.DateField(auto_now_add=True,blank=True, null=True) 

    def __str__(self):
        return f"{self.company.name} GST Registration - {self.registration_name}"
    
    
class GSTRateDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True)
    hsn_sac_details = models.CharField(max_length=100, blank=True, null=True)
    hsn_sac = models.CharField(max_length=50, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    classification_hsn = models.ForeignKey(Classification,on_delete=models.SET_NULL,null=True,blank=True, related_name="hsn_rates")
    gst_rate_details_choice = models.CharField(max_length=100, blank=True, null=True) 
    taxability_type = models.CharField(max_length=100, blank=True, null=True)
    classification_gst = models.ForeignKey(Classification,on_delete=models.SET_NULL,null=True,blank=True, related_name="gst_rates") 
    gst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0.00,blank=True, null=True)
    interstate_threshold = models.CharField(max_length=255,blank=True, null=True)  
    intrastate_threshold = models.CharField(max_length=255,blank=True, null=True) 
    threshold_includes = models.CharField(max_length=100, blank=True, null=True)  
    create_summary_for = models.CharField(max_length=100, blank=True, null=True)
    minimum_length = models.IntegerField(blank=True, null=True)
    show_gst_advances = models.BooleanField(default=False)
    application_from = models.CharField(max_length=100, blank=True, null=True)
    update_gst_status_vouchers = models.BooleanField(default=False)
    update_gst_status_returns = models.BooleanField(default=False)
    
    def _str_(self):
        return f"{self.company.name} GST Rate Details"
    
class GSTSettings(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True)
    return_type = models.CharField(max_length=100, null=True)
    gst_rate = models.ForeignKey(GSTRateDetails, on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return f"{self.company} - {self.return_type}"

class TdsNatureOfPayment(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=128,null=True, blank=True)  
    section = models.CharField(max_length=128,null=True, blank=True)  
    payment_code = models.CharField(max_length=128,null=True, blank=True)  
    remittance_code = models.CharField(max_length=128,null=True, blank=True)
    rate_individuals_huf = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True
    )
    rate_deductee =  models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True
    )
    thresholdLimit = models.IntegerField(
        null=True,
        blank=True
    )

    def __str__(self):
        return self.name

class GroupSlabRate(models.Model):
    greater_than = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    rate_upto = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    taxability = models.CharField(max_length=50, null=True, blank=True)
    igst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    sgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    cess_type = models.CharField(max_length=100, blank=True, null=True)  
    cess_rate = models.DecimalField(max_digits=6, decimal_places=2, blank=True, null=True)
    cess_unit_value = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    kerala_flood_cess = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    input_tax = models.BooleanField(default=False)

class Group(models.Model):
    name = models.CharField(max_length=128)
    under = models.ForeignKey(ListofGroups, on_delete=models.CASCADE, null=True, blank=True, related_name='subgroups')
    behaves_like_subledger = models.BooleanField(default=False)
    net_debit_credit_balance = models.BooleanField(default=False)
    used_for_calculation = models.BooleanField(default=False)
    allocation_method = models.CharField(max_length=128, blank=True)
    hsn_source = models.CharField(max_length=128, null=True, blank=True)
    hsn_code = models.CharField(max_length=128, null=True, blank=True)
    hsn_description = models.CharField(max_length=128, null=True, blank=True)
    hsn_classification = models.ForeignKey(Classification, on_delete=models.CASCADE, null=True, blank=True, related_name='hsn_groups')
    gst_rate_source = models.CharField(max_length=128, null=True, blank=True)
    gst_classification = models.ForeignKey(Classification, on_delete=models.CASCADE, null=True, blank=True, related_name='gst_groups')
    taxability_type = models.CharField(max_length=128, null=True, blank=True)
    gst_rate = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    slab_rate = models.ManyToManyField(SlabRate,  blank=True)
    group_slab_rate = models.ManyToManyField(GroupSlabRate,  blank=True)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    sgst_rate = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    nature_transaction = models.CharField(max_length=200, blank=True, null=True)
    cess_type = models.CharField(max_length=100, blank=True, null=True)  
    cess_rate = models.DecimalField(max_digits=6, decimal_places=2, blank=True, null=True)
    cess_unit_value = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    kerala_flood_cess = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    reverse_charge = models.BooleanField(default=False)
    input_tax = models.BooleanField(default=False)
    tds_nature =  models.ForeignKey(TdsNatureOfPayment, on_delete=models.CASCADE, null=True, blank=True,)

    def str(self):
        return self.name

class StockSlabRate(models.Model):
    greater_than = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    rate_upto = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    taxability_type = models.CharField(max_length=50, null=True, blank=True)
    igst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    sgst_utgst_rate = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    cess_valuation_type = models.CharField(max_length=100, null=True, blank=True)
    cess_rate_percentage = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    cess_rate_per_unit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    kerala_flood_cess_rate = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    reverse_charge = models.BooleanField(default=False) 
    input_tax_credit = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Slab {self.greater_than} - {self.rate_upto}"

class StockGroup(models.Model):
    name = models.CharField(max_length=128, null=True,blank=True)
    under = models.CharField(max_length=128, null=True,blank=True)
    should_qty = models.BooleanField(default=False)
    hsn_source = models.CharField(max_length=128, null=True, blank=True)
    hsn_source_details = models.CharField(max_length=128, null=True, blank=True)
    hsn_code = models.CharField(max_length=128, null=True, blank=True)
    hsn_description = models.CharField(max_length=128, null=True, blank=True)
    gst_rate_source = models.CharField(max_length=128, null=True, blank=True)
    hsn_gst_classification = models.ForeignKey(Classification, on_delete=models.CASCADE, related_name='hsn_stock_group', null=True, blank=True)
    gst_classification = models.ForeignKey(Classification, on_delete=models.CASCADE, related_name='gst_stock_group', null=True, blank=True)
    taxability_type = models.CharField(max_length=128, null=True, blank=True)
    gst_rate  = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    slab_rate = models.ManyToManyField(SlabRate, blank=True)
    group_slab_rate = models.ManyToManyField(StockSlabRate, blank=True)
    gst_source_details = models.CharField(max_length=255, blank=True, null=True)
    igst_rate = models.DecimalField(max_digits=5,decimal_places=2, default=0.00, blank=True, null=True)
    cgst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0.00, blank=True, null=True)
    sgst_utgst_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0.00, blank=True, null=True)
    cess_valuation_type = models.CharField(max_length=255, blank=True, null=True)
    cess_rate_percentage = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    cess_rate_per_unit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    kerala_food_cess_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0.00,blank=True, null=True)
    reverse_charge = models.BooleanField(default=False)
    input_tax_credit = models.BooleanField(default=False)

    def __str__(self):
        return self.name
    
    
class UQC(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class Unit(models.Model):

    UNIT_TYPE = (
        ("Simple", "Simple"),
        ("Compound", "Compound"),
    )

    type = models.CharField(max_length=10, choices=UNIT_TYPE)


    symbol = models.CharField(max_length=20, blank=True, null=True)
    formal_name = models.CharField(max_length=50, blank=True, null=True)
    uqc = models.ForeignKey(UQC, on_delete=models.SET_NULL, null=True, blank=True)
    decimal_places = models.IntegerField(default=0)

  
    first_unit = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='compound_first'
    )
    second_unit = models.ForeignKey(
        'self',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='compound_second'
    )
    conversion_factor = models.CharField(max_length=10, blank=True, null=True)


    def __str__(self):
        return f"{self.type} Unit - {self.id}"
    
class TDSDeductorDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    tan_registration_number = models.CharField(max_length=100, null=True, blank=True)
    tan = models.CharField(max_length=100, null=True, blank=True)
    deductor_type = models.CharField(max_length=100, null=True, blank=True)
    deductor_branch = models.CharField(max_length=100, null=True, blank=True)
    alter_person_responsible = models.BooleanField(default=False)
    ignore_it_exemption_limit = models.BooleanField(default=False)
    activate_tds_stock_item = models.BooleanField(default=False)

    def __str__(self):
        return f"TDS Details for {self.company.name}"
    
class TDSPersonResponsibleDetail(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    name = models.CharField(max_length=100, null=True, blank=True)
    parent_name = models.CharField(max_length=100, null=True, blank=True)
    designation = models.CharField(max_length=100, null=True, blank=True)
    pan = models.CharField(max_length=100, null=True, blank=True)
    flat_no = models.CharField(max_length=100, null=True, blank=True)
    building_name = models.CharField(max_length=100, null=True, blank=True)
    street = models.CharField(max_length=100, null=True, blank=True)
    area = models.CharField(max_length=100, null=True, blank=True)
    city = models.CharField(max_length=100, null=True, blank=True)
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, blank=True)
    pincode = models.CharField(max_length=50, null=True, blank=True)
    mobile = models.CharField(max_length=50, null=True, blank=True)
    std_code = models.CharField(max_length=50, null=True, blank=True)
    telephone = models.CharField(max_length=50, null=True, blank=True)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return f"{self.company.name} - Person Responsible"
    
 
 
class TCSCollectorDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    tan_registration_number = models.CharField(max_length=20, null=True, blank=True)
    tax_eduction_collection_account_number = models.CharField(max_length=20, null=True, blank=True)
    collector_type = models.CharField(max_length=100, null=True, blank=True)
    collector_branch = models.CharField(max_length=100, null=True, blank=True)
    alter_person_responsible = models.BooleanField(default=False)
    ignore_it_exemption_limit = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.company.name} TDS Collector Details"   
    
    
class TCSPersonResponsibleDetail(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    name = models.CharField(max_length=100, null=True, blank=True)
    parent_name = models.CharField(max_length=100, null=True, blank=True)
    designation = models.CharField(max_length=100, null=True, blank=True)
    pan = models.CharField(max_length=100, null=True, blank=True)
    flat_no = models.CharField(max_length=100, null=True, blank=True)
    building_name = models.CharField(max_length=100, null=True, blank=True)
    street = models.CharField(max_length=100, null=True, blank=True)
    area = models.CharField(max_length=100, null=True, blank=True)
    city = models.CharField(max_length=100, null=True, blank=True)
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, blank=True)
    pincode = models.CharField(max_length=50, null=True, blank=True)
    mobile = models.CharField(max_length=50, null=True, blank=True)
    std_code = models.CharField(max_length=50, null=True, blank=True)
    telephone = models.CharField(max_length=50, null=True, blank=True)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return f"{self.company.name} - Person Responsible"


class VATDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True, blank=True)
    state = models.ForeignKey(State, on_delete=models.CASCADE, null=True, blank=True)
    tin = models.CharField(max_length=50, null=True, blank=True)
    interstate_sales_tax_number = models.CharField(max_length=50, null=True, blank=True)
    alter_tax_rate_details = models.BooleanField(default=False)
    define_vat_commodity = models.BooleanField(default=False)
    deactivate_from = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.company.name} VAT Details"
    
class VATTaxRate(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='service_tax_rates',null=True)
    tax_rate = models.DecimalField(max_digits=50, decimal_places=2, default=0.00,null=True)
    cess = models.DecimalField(max_digits=50, decimal_places=2, default=0.00,null=True)
    tax_type = models.CharField(max_length=100,null=True)

    def __str__(self):
        return f"{self.company.name} - {self.tax_type}"
    
    
class ExciseDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True, blank=True)
    state = models.ForeignKey(State, on_delete=models.CASCADE, null=True, blank=True)
    unit_name = models.CharField(max_length=100,null=True)
    address = models.TextField(null=True, blank=True)
    pincode = models.CharField(max_length=100,null=True, blank=True)
    telephone_number = models.CharField(max_length=100, null=True, blank=True)
    registration_type = models.CharField(max_length=100,null=True, blank=True)
    type_of_manufacturer = models.CharField(max_length=100, null=True, blank=True)
    ecc_number = models.CharField(max_length=100,null=True, blank=True)
    set_alter_tariff = models.BooleanField(default=False)
    define_tariff_masters = models.BooleanField(default=False)
    deactivate_from = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.company.name} Excise Details"
    
class ExciseTariffDetail(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, related_name='excise_tariff_details',null=True)
    tariff_name = models.CharField(max_length=200,null=True)
    hsn_code = models.CharField(max_length=50,null=True)
    reporting_uom = models.CharField(max_length=50,null=True)
    valuation_type = models.CharField(max_length=100,null=True)
    rate = models.DecimalField(max_digits=50, decimal_places=2, null=True, blank=True)
    rate_per_unit = models.DecimalField(max_digits=50, decimal_places=2, null=True, blank=True)

    def __str__(self):
        return f"{self.tariff_name} ({self.company.name})"
    
    
class ServiceTaxDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True, blank=True)
    registration_number = models.CharField(max_length=100,null=True)
    organisation_type = models.CharField(max_length=100,null=True)
    set_alter_service_tax = models.BooleanField(default=False)
    define_service_category_masters = models.BooleanField(default=False)
    reverse_charge_applicable = models.BooleanField(default=False)
    deactivate_from = models.DateField(null=True, blank=True)
    is_monthly_format = models.CharField(max_length=10, null=True, blank=True)
    compute_tax_liability = models.CharField(max_length=20, null=True, blank=True)

    def __str__(self):
        return f"{self.company.name} Service Tax Details"
    

class ServiceTaxRate(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=100,null=True)
    service_tax = models.DecimalField(max_digits=5, decimal_places=2, default=0,null=True)
    education_cess = models.DecimalField(max_digits=5, decimal_places=2, default=0,null=True)
    secondary_education_cess = models.DecimalField(max_digits=5, decimal_places=2, default=0,null=True)
    swachh_bharat_cess = models.DecimalField(max_digits=5, decimal_places=2, default=0,null=True)
    krishi_kalyan_cess = models.DecimalField(max_digits=5, decimal_places=2, default=0,null=True)
    is_monthly_format = models.BooleanField(default=False, null=True, blank=True)
    compute_tax_liability = models.CharField( max_length=100, null=True, blank=True)
    def __str__(self):
        return f"{self.company.name} - {self.name}"
    
    
class PayrollStatutoryDetails(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True, blank=True)
    pf_company_code = models.CharField(max_length=100, blank=True, null=True)
    pf_account_group_code = models.CharField(max_length=100, blank=True, null=True)
    pf_security_code = models.CharField(max_length=100, blank=True, null=True)
    esi_company_code = models.CharField(max_length=100, blank=True, null=True)
    esi_branch_office = models.CharField(max_length=100, blank=True, null=True)
    esi_working_days = models.PositiveIntegerField(blank=True, null=True)
    nps_registration_number = models.CharField(max_length=100, blank=True, null=True)
    nps_branch_office_number = models.CharField(max_length=100, blank=True, null=True)
    tan_number = models.CharField(max_length=100, blank=True, null=True)
    tan_registration_number = models.CharField(max_length=100, blank=True, null=True)
    income_tax_ward = models.CharField(max_length=100, blank=True, null=True)
    deductor_type = models.CharField(max_length=100, blank=True, null=True)
    deductor_branch = models.CharField(max_length=100, blank=True, null=True)
    person_responsible = models.CharField(max_length=100, blank=True, null=True)
    son_daughter_of = models.CharField(max_length=100, blank=True, null=True)
    designation = models.CharField(max_length=100, blank=True, null=True)
    pan = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payroll Statutory Details for {self.company.name}"
    
    
class MerchantProfile(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    name = models.CharField(max_length=100)
    payment_method = models.CharField(max_length=100, blank=True, null=True)
    merchant_name = models.CharField(max_length=100, blank=True, null=True)
    create_another = models.BooleanField(default=False)
    merchant_id = models.CharField(max_length=100, blank=True, null=True)
    registered_email = models.EmailField(max_length=100,blank=True, null=True)
    registered_mobile = models.CharField(max_length=100,blank=True, null=True)
    upi_id = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.name} - {self.payment_method}"


class CompanyAddress(models.Model):
    company = models.ForeignKey(Company, on_delete=models.CASCADE,null=True)
    mailing_name = models.CharField(max_length=100, blank=True, null=True)
    address = models.CharField(max_length=100, blank=True, null=True)
    pincode = models.CharField(max_length=100, blank=True, null=True)
    phone = models.CharField(max_length=100, blank=True, null=True)
    mobile = models.CharField(max_length=100, blank=True, null=True)
    fax = models.CharField(max_length=100, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    website = models.URLField(blank=True, null=True)

    def __str__(self):
        return f"{self.mailing_name or 'Address'} for {self.company.name}"

class TdsDetails(models.Model):
    nature_of_payment = models.ForeignKey(TdsNatureOfPayment, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class TdsDetailsHistory(models.Model):
    application_from =models.DateTimeField()
    nature_of_payment = models.ForeignKey(TdsNatureOfPayment, on_delete=models.CASCADE, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)