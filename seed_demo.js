const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding demo data into Supabase...');

  // 1. Business Settings
  const settingsCount = await prisma.businessSettings.count();
  if (settingsCount === 0) {
    await prisma.businessSettings.create({
      data: {
        business_name: 'Solaris Energy Solutions (Demo)',
        owner_name: 'Kashan Khan',
        phone: '+92 334 1911680',
        email: 'info@solarisenergy.com',
        address: 'Main Commercial Plaza, Sector G-11, Islamabad',
        region: 'Islamabad',
        ntn_or_tax_id: 'NTN-892104-5',
        currency: 'PKR',
        receipt_footer_note: 'Thank you for choosing Solaris Energy Solutions! Powering a greener Pakistan.'
      }
    });
    console.log('✔ Created business settings');
  }

  // 2. Accounts
  const accountsCount = await prisma.account.count();
  if (accountsCount === 0) {
    const accs = [
      { account_type: 'Cash Account', account_title: 'Cash in Hand (Shop Counter)', region: 'Islamabad', balance: 450000 },
      { account_type: 'Bank Account', account_title: 'Meezan Bank Ltd (A/C: 0102030405)', region: 'Islamabad', balance: 1850000 },
      { account_type: 'Customers', account_title: 'Ali Solar Installers', region: 'Rawalpindi', contact_number: '0300-1234567', balance: 45000 },
      { account_type: 'Customers', account_title: 'Tariq Mehmood (Farmhouse Project)', region: 'Chakwal', contact_number: '0333-9876543', balance: 120000 },
      { account_type: 'Customers', account_title: 'Ahmad Khan (Walk-in Customer)', region: 'Islamabad', contact_number: '0345-5551234', balance: 0 },
      { account_type: 'Suppliers', account_title: 'Longi Solar Direct Importers', region: 'Lahore', contact_number: '042-35889900', balance: 350000 },
      { account_type: 'Suppliers', account_title: 'Inverex Power Official Karachi', region: 'Karachi', contact_number: '021-34567890', balance: 180000 },
      { account_type: 'Expense Account', account_title: 'Shop Rent & Utilities', region: 'Islamabad', balance: 0 },
      { account_type: 'Expense Account', account_title: 'Staff Salaries & Commission', region: 'Islamabad', balance: 0 },
      { account_type: 'Income Account', account_title: 'Solar Installation & Service Income', region: 'Islamabad', balance: 0 }
    ];

    for (const a of accs) {
      await prisma.account.create({ data: a });
    }
    console.log('✔ Created initial Chart of Accounts');
  }

  // 3. Products
  const productsCount = await prisma.product.count();
  if (productsCount === 0) {
    const prods = [
      { item_name: 'Longi Hi-MO 6 Solar Panel 585W', accounting_unit: 'Watt', category: 'Solar Panels', remarks: 'Tier 1 Mono Perc N-Type' },
      { item_name: 'Jinko Tiger Neo N-Type 590W', accounting_unit: 'Watt', category: 'Solar Panels', remarks: 'High Efficiency TopCon' },
      { item_name: 'Inverex Nitrox 10kW On-Grid Inverter', accounting_unit: 'Number', category: 'Inverters', remarks: 'Three Phase Dual MPPT' },
      { item_name: 'Growatt 6kW Hybrid Inverter (SPF 6000)', accounting_unit: 'Number', category: 'Inverters', remarks: 'Single Phase Hybrid' },
      { item_name: 'Narada Lithium Battery 48V 100Ah (5kWh)', accounting_unit: 'Number', category: 'Batteries', remarks: 'LiFePO4 6000 cycles' },
      { item_name: 'DC Cable 6mm Double Insulated (Roll)', accounting_unit: 'Roll', category: 'Accessories', remarks: '100m roll UV resistant' },
      { item_name: 'Structure L2 Galvanized Heavy Duty', accounting_unit: 'Set', category: 'Mounting Structure', remarks: 'Custom 14-gauge iron structure' }
    ];

    for (const p of prods) {
      await prisma.product.create({ data: p });
    }
    console.log('✔ Created sample products catalog');
  }

  // 4. Sample Purchases (to give inventory stock)
  const purchasesCount = await prisma.purchase.count();
  if (purchasesCount === 0) {
    const supplier = await prisma.account.findFirst({ where: { account_type: 'Suppliers' } });
    const samplePurchases = [
      { invoice_no: 'PUR-101', item_name: 'Longi Hi-MO 6 Solar Panel 585W', accounting_unit: 'Watt', power_watt: 585, quantity: 100, rate: 36, amount: 2106000, paidAmount: 2106000, remainingAmount: 0, paymentStatus: 'paid', supplier_id: supplier?.id, supplier_name: supplier?.account_title, purchase_date: '2026-08-01' },
      { invoice_no: 'PUR-102', item_name: 'Inverex Nitrox 10kW On-Grid Inverter', accounting_unit: 'Number', power_watt: null, quantity: 10, rate: 320000, amount: 3200000, paidAmount: 2500000, remainingAmount: 700000, paymentStatus: 'partial', supplier_id: supplier?.id, supplier_name: supplier?.account_title, purchase_date: '2026-08-05' },
      { invoice_no: 'PUR-103', item_name: 'Narada Lithium Battery 48V 100Ah (5kWh)', accounting_unit: 'Number', power_watt: null, quantity: 8, rate: 390000, amount: 3120000, paidAmount: 3120000, remainingAmount: 0, paymentStatus: 'paid', supplier_id: supplier?.id, supplier_name: supplier?.account_title, purchase_date: '2026-08-10' }
    ];

    for (const pu of samplePurchases) {
      await prisma.purchase.create({ data: pu });
    }
    console.log('✔ Created initial purchase inventory stock');
  }

  // 5. Sample Sales
  const salesCount = await prisma.sale.count();
  if (salesCount === 0) {
    const customer = await prisma.account.findFirst({ where: { account_type: 'Customers' } });
    await prisma.sale.create({
      data: {
        invoice_no: 'SL-1001',
        customer_id: customer?.id,
        customer_name: customer?.account_title || 'Ali Solar Installers',
        customer_phone: '0300-1234567',
        customer_area: 'Rawalpindi',
        sale_date: '2026-08-18',
        subtotal: 585000,
        discount_percent: 0,
        discount_amount: 0,
        net_total: 610000,
        total_received: 500000,
        remaining_balance: 110000,
        status: 'partial',
        remarks: '10kW System Complete Kit with Installation',
        sale_items: {
          create: [
            { item_name: 'Longi Hi-MO 6 Solar Panel 585W', power_watt: 585, quantity: 20, rate: 50, amount: 585000, accounting_unit: 'Watt' }
          ]
        },
        sale_other_credits: {
          create: [
            { item_name: 'Structure & Mounting Kit', quantity: 1, rate: 15000, amount: 15000 },
            { item_name: 'Installation & Electrical Wiring Labor', quantity: 1, rate: 10000, amount: 10000 }
          ]
        },
        sale_payments: {
          create: [
            { payment_account_name: 'Cash in Hand (Shop Counter)', pay_date: '2026-08-18', amount: 500000 }
          ]
        }
      }
    });
    console.log('✔ Created sample sale order SL-1001');
  }

  console.log('✅ ALL DEMO DATA SEEDED SUCCESSFULLY INTO SUPABASE!');
  await prisma.$disconnect();
}

main().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
