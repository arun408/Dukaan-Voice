
import { useEffect, useRef, useState } from 'react'
import Fuse from 'fuse.js'
import './App.css'
import Auth from './Auth'
import { supabase, isSupabaseConfigured } from './supabase'

const initialTransactions = [
  {
    id: 1,
    name: 'Rahul Sharma',
    detail: 'Grocery items',
    amount: 850,
    time: '10:42 AM',
    type: 'sale',
    date: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Priya Verma',
    detail: 'Milk, Bread, Eggs',
    amount: 240,
    time: '10:18 AM',
    type: 'sale',
    date: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'Amit Kumar',
    detail: 'Customer credit',
    amount: 500,
    time: '09:55 AM',
    type: 'credit',
    date: new Date().toISOString(),
  },
]

const navigation = [
  { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
  { id: 'sales', icon: '↗', label: 'Sales' },
  { id: 'inventory', icon: '▦', label: 'Inventory' },
  { id: 'udhaar', icon: '◷', label: 'Udhaar' },
  { id: 'expenses', icon: '₹', label: 'Expenses' },
  { id: 'reports', icon: '▥', label: 'Reports' },
]

const translations = {
  hi: {
    dashboard: 'डैशबोर्ड',
    sales: 'बिक्री',
    inventory: 'इन्वेंटरी',
    today: 'आज',
    yesterday: 'कल',
    allTime: 'सभी समय',
    udhaar: 'उधार',
    expenses: 'खर्चे',
    reports: 'रिपोर्ट',
    welcome: 'आज आपके व्यापार में क्या हो रहा है।',
    eyebrow: 'एक नज़र में आपका व्यापार',
    description: 'अपनी दुकान को आसानी से संभालें। बस बोलिए और बाकी हिसाब हम संभाल लेंगे।',
    totalSales: 'कुल बिक्री',
    totalExpenses: 'कुल खर्च',
    totalOrders: 'कुल ऑर्डर',
    pendingUdhaar: 'बाकी उधार',
    lowStock: 'कम स्टॉक वाली वस्तुएं',
    salesPageEyebrow: 'बिक्री प्रबंधन',
    salesHeading: 'अपनी बिक्री प्रबंधित करें।',
    salesDescription: 'नई बिक्री दर्ज करें और अपने व्यापार के लेन-देन पर नज़र रखें।',
    recordNewSale: 'नई बिक्री दर्ज करें',
    saleFormDescription: 'नीचे अपनी बिक्री का विवरण भरें।',
    customerName: 'ग्राहक का नाम',
    customerPlaceholder: 'ग्राहक का नाम दर्ज करें',
    productName: 'उत्पाद का नाम',
    selectProduct: 'उत्पाद चुनें',
    available: 'उपलब्ध',
    quantity: 'मात्रा',
    enterQuantity: 'मात्रा दर्ज करें',
    unit: 'इकाई',
    kilogram: 'किलोग्राम (kg)',
    gram: 'ग्राम (g)',
    litre: 'लीटर',
    millilitre: 'मिलीलीटर (ml)',
    piece: 'नग',
    packet: 'पैकेट',
    dozen: 'दर्जन',
    pricePerUnit: 'प्रति इकाई कीमत (₹)',
    enterPrice: 'कीमत दर्ज करें',
    totalSaleAmount: 'कुल बिक्री राशि',
    recordSale: 'बिक्री दर्ज करें',
    allSales: 'सभी बिक्री',
    recentSalesRecords: 'आपकी हाल की बिक्री का रिकॉर्ड',
    inventoryPageEyebrow: 'इन्वेंटरी प्रबंधन',
    inventoryHeading: 'अपने स्टॉक का प्रबंधन करें।',
    inventoryDescription: 'उत्पादों, स्टॉक और कीमतों पर नज़र रखें।',
    lowStockAlert: 'कम स्टॉक अलर्ट',
    stockRunningLow: 'का स्टॉक कम है। कृपया जल्द रीस्टॉक करें!',
    totalStockValue: 'कुल स्टॉक मूल्य',
    currentInventoryWorth: 'वर्तमान इन्वेंटरी का मूल्य',
    restockHistory: 'रीस्टॉक इतिहास',
    records: 'रिकॉर्ड',
    noRestockHistory: 'रीस्टॉक का कोई इतिहास उपलब्ध नहीं है।',
    added: 'जोड़ा गया',
    stockMovementHistory: 'स्टॉक मूवमेंट इतिहास',
    noStockMovementHistory: 'स्टॉक मूवमेंट का कोई इतिहास उपलब्ध नहीं है।',
    sold: 'बेचा गया',
    restocked: 'रीस्टॉक किया गया',
    topSellingProducts: 'सबसे अधिक बिकने वाले उत्पाद',
    top5: 'शीर्ष 5',
    noSalesData: 'अभी तक बिक्री का डेटा उपलब्ध नहीं है।',
    highestStockValue: 'सबसे अधिक स्टॉक मूल्य',
    lowStockProducts: 'कम स्टॉक वाले उत्पाद',
    products: 'उत्पाद',
    allProductsSufficientStock: 'सभी उत्पादों का स्टॉक पर्याप्त है।',
    totalStockMovements: 'कुल स्टॉक मूवमेंट',
    totalMovements: 'कुल मूवमेंट',
    salesAndRestockRecords: 'बिक्री और रीस्टॉक रिकॉर्ड',
    enterProductName: 'उत्पाद का नाम दर्ज करें',
    editProduct: 'उत्पाद संपादित करें',
    addNewProduct: 'नया उत्पाद जोड़ें',
    enterProductDetails: 'अपने इन्वेंटरी में उत्पाद जोड़ने के लिए विवरण भरें।',
    updateProduct: 'उत्पाद अपडेट करें',
    addProduct: 'उत्पाद जोड़ें',
    cancel: 'रद्द करें',
    allProducts: 'सभी उत्पाद',
    productsInInventory: 'आपकी इन्वेंटरी में उत्पाद',
    searchProducts: 'उत्पाद खोजें...',
    all: 'सभी',
    inStock: 'स्टॉक में',
    exportInventory: 'इन्वेंटरी एक्सपोर्ट करें',
    exportLowStock: 'कम स्टॉक एक्सपोर्ट करें',
    noProductsFound: 'कोई उत्पाद नहीं मिला।',
    stockValue: 'स्टॉक मूल्य',
    remaining: 'शेष',
    per: 'प्रति',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    restock: 'रीस्टॉक',
    addStockPrompt: 'कितना स्टॉक जोड़ना है?',
    productUpdatedSuccessfully: 'उत्पाद सफलतापूर्वक अपडेट किया गया!',
    productAddedSuccessfully: 'उत्पाद सफलतापूर्वक जोड़ा गया!',
    confirmDeleteProduct: 'क्या आप वाकई इस उत्पाद को हटाना चाहते हैं?',
    productDeletedSuccessfully: 'उत्पाद सफलतापूर्वक हटा दिया गया!',
    invalidRestockQuantity: 'कृपया स्टॉक जोड़ने के लिए सही मात्रा दर्ज करें।',
    restockProductNotFound: 'उत्पाद नहीं मिला।',
    stockUpdatedSuccessfully: 'स्टॉक सफलतापूर्वक अपडेट किया गया!',
    inventoryExportedSuccessfully: 'इन्वेंटरी सफलतापूर्वक एक्सपोर्ट की गई!',
    noLowStockProductsFound: 'कम स्टॉक वाला कोई उत्पाद नहीं मिला।',
    lowStockReportExportedSuccessfully: 'कम स्टॉक की रिपोर्ट सफलतापूर्वक एक्सपोर्ट की गई!',
    udhaarPageEyebrow: 'उधार प्रबंधन',
    udhaarHeading: 'ग्राहकों का उधार प्रबंधित करें।',
    udhaarDescription: 'ग्राहकों का बकाया और लंबित भुगतान ट्रैक करें।',
    addNewUdhaar: 'नया उधार जोड़ें',
    udhaarFormDescription: 'ग्राहक का लंबित भुगतान दर्ज करें।',
    udhaarAmount: 'उधार राशि (₹)',
    enterAmount: 'राशि दर्ज करें',
    addUdhaar: 'उधार जोड़ें',
    customerUdhaar: 'ग्राहकों का उधार',
    customerRecords: 'ग्राहक रिकॉर्ड',
    total: 'कुल',
    paid: 'जमा राशि',
    pending: 'बाकी',
    paymentPlaceholder: 'भुगतान ₹',
    receivePayment: 'भुगतान प्राप्त करें',
    invalidPaymentAmount: 'कृपया भुगतान की सही राशि दर्ज करें।',
    maximumPayment: 'अधिकतम {amount} रुपये का ही भुगतान प्राप्त किया जा सकता है।',
    paymentReceived: '{name} से {amount} रुपये का भुगतान सफलतापूर्वक प्राप्त हो गया।',
    udhaarAddedSuccessfully: 'उधार सफलतापूर्वक जोड़ दिया गया!',
    expensesPageEyebrow: 'खर्च प्रबंधन',
    expensesHeading: 'अपने दुकान के खर्चों का प्रबंधन करें।',
    expensesDescription: 'दुकान के रोज़ाना होने वाले खर्चों का हिसाब रखें।',
    recordNewExpense: 'नया खर्च दर्ज करें',
    expenseTitle: 'खर्च का नाम',
    expenseTitlePlaceholder: 'जैसे बिजली का बिल',
    category: 'श्रेणी',
    other: 'अन्य',
    rent: 'किराया',
    electricity: 'बिजली',
    transport: 'परिवहन',
    stockPurchase: 'स्टॉक खरीद',
    salary: 'वेतन',
    maintenance: 'रखरखाव',
    expenseAmount: 'राशि (₹)',
    enterExpenseAmount: 'राशि दर्ज करें',
    expenseDescription: 'विवरण (वैकल्पिक)',
    expenseDescriptionPlaceholder: 'खर्च का विवरण जोड़ें',
    recordExpense: 'खर्च दर्ज करें',
    expenseSummary: 'खर्च का सारांश',
    expenseHistory: 'खर्च का इतिहास',
    noExpensesRecorded: 'अभी तक कोई खर्च दर्ज नहीं किया गया है।',
    expenseRecordedSuccessfully: 'खर्च सफलतापूर्वक दर्ज किया गया!',
    invalidExpenseDetails: 'कृपया खर्च की सही जानकारी दर्ज करें।',
    reportsHeading: 'बिज़नेस रिपोर्ट',
    reportsDescription: 'अपनी दुकान के वित्तीय प्रदर्शन को समझें।',
    recordedSales: 'दर्ज की गई बिक्री',
    recordedExpenses: 'दर्ज किए गए खर्च',
    netProfit: 'शुद्ध लाभ',
    estimatedSalesMinusExpenses: 'अनुमानित बिक्री में से खर्च घटाकर',
    outstandingCustomerPayments: 'ग्राहकों का बकाया भुगतान',
    totalTransactions: 'कुल लेन-देन',
    recordedTransactions: 'दर्ज किए गए लेन-देन',
    filteredSales: 'फ़िल्टर की गई बिक्री',
    salesForSelectedDateFilter: 'चुनी गई तारीख के अनुसार बिक्री',
    weeklySales: 'साप्ताहिक बिक्री',
    last7DaysFromSelectedDate: 'चुनी गई तारीख से पिछले 7 दिनों की बिक्री',
    monthlySales: 'मासिक बिक्री',
    salesForSelectedMonth: 'चुने गए महीने की बिक्री',
    salesTrend: 'बिक्री का रुझान',
    last7Days: 'पिछले 7 दिन',
    sevenDaysEndingYesterday: 'कल समाप्त हुए पिछले 7 दिन',
    sevenDaysEndingSelectedDate: 'चुनी गई तारीख पर समाप्त हुए 7 दिन',
    topSellingProducts: 'सबसे ज़्यादा बिकने वाले उत्पाद',
    noSalesDataAvailable: 'अभी बिक्री का कोई डेटा उपलब्ध नहीं है।',
    bestSalesDay: 'सबसे अच्छी बिक्री वाला दिन',
    highestSalesInLast7Days: 'पिछले 7 दिनों में सबसे ज़्यादा बिक्री',
    expenseCategories: 'खर्च की श्रेणियाँ',
    categoriesCount: 'श्रेणियाँ',
    noExpenseDataAvailable: 'अभी खर्च का कोई डेटा उपलब्ध नहीं है।',
    highestExpense: 'सबसे बड़ा खर्च',
    topCustomers: 'शीर्ष ग्राहक',
    noCustomerSalesDataAvailable: 'अभी ग्राहकों की बिक्री का डेटा उपलब्ध नहीं है।',
    totalPurchases: 'कुल खरीदारी',
    udhaarLeaderboard: 'उधार सूची',
    noPendingUdhaarAvailable: 'अभी कोई बकाया उधार नहीं है।',
    paymentRecovery: 'भुगतान वसूली',
    totalRecovered: 'कुल वसूली',
    smartBusinessInsights: 'स्मार्ट बिज़नेस जानकारी',
    insightsCount: 'जानकारियाँ',
    noBusinessInsightsAvailable: 'अभी कोई बिज़नेस जानकारी उपलब्ध नहीं है।',
    mon: 'सोमवार',
    tue: 'मंगलवार',
    wed: 'बुधवार',
    thu: 'गुरुवार',
    fri: 'शुक्रवार',
    sat: 'शनिवार',
    sun: 'रविवार',
    restockAlert: 'स्टॉक भरने की चेतावनी',
    restockAlertMessage: '{count} उत्पादों का स्टॉक कम है। कृपया दोबारा स्टॉक भरें।',
    udhaarAlert: 'उधार की चेतावनी',
    salesInsight: 'बिक्री की जानकारी',
    salesInsightMessage: 'पिछले 7 दिनों में {day} को सबसे ज़्यादा बिक्री हुई।',
    expenseInsight: 'खर्च की जानकारी',
    expenseInsightMessage: 'सबसे बड़ा खर्च {name} है (₹{amount})।',
    udhaarAlertMessage: '{name} का ₹{amount} उधार बाकी है।',
  },
  en: {
    dashboard: 'Dashboard',
    sales: 'Sales',
    inventory: 'Inventory',
    today: 'Today',
    yesterday: 'Yesterday',
    allTime: 'All Time',
    udhaar: 'Credit',
    expenses: 'Expenses',
    reports: 'Reports',
    welcome: "Here's what's happening today.",
    eyebrow: 'YOUR BUSINESS AT A GLANCE',
    description: 'Manage your business smartly. Just speak, and let us handle the accounting.',
    totalSales: 'Total Sales',
    totalExpenses: 'Total Expenses',
    totalOrders: 'Total Orders',
    pendingUdhaar: 'Pending Credit',
    lowStock: 'Low Stock Items',
    salesPageEyebrow: 'SALES MANAGEMENT',
    salesHeading: 'Manage your sales.',
    salesDescription: 'Record new sales and track your business transactions.',
    recordNewSale: 'Record New Sale',
    saleFormDescription: 'Enter the details of your sale below.',
    customerName: 'Customer Name',
    customerPlaceholder: 'Enter customer name',
    productName: 'Product Name',
    selectProduct: 'Select a product',
    available: 'available',
    quantity: 'Quantity',
    enterQuantity: 'Enter quantity',
    unit: 'Unit',
    kilogram: 'Kilogram (kg)',
    gram: 'Gram (g)',
    litre: 'Litre',
    millilitre: 'Millilitre (ml)',
    piece: 'Piece',
    packet: 'Packet',
    dozen: 'Dozen',
    pricePerUnit: 'Price per Unit (₹)',
    enterPrice: 'Enter price',
    totalSaleAmount: 'Total Sale Amount',
    recordSale: 'Record Sale',
    allSales: 'All Sales',
    recentSalesRecords: 'Your recent sales records',
    inventoryPageEyebrow: 'INVENTORY MANAGEMENT',
    inventoryHeading: 'Manage your stock.',
    inventoryDescription: 'Keep track of your products, stock, and prices.',
    lowStockAlert: 'LOW STOCK ALERT',
    stockRunningLow: 'stock is running low. Please restock soon!',
    totalStockValue: 'Total Stock Value',
    currentInventoryWorth: 'Current inventory worth',
    restockHistory: 'Restock History',
    records: 'Records',
    noRestockHistory: 'No restock history available.',
    added: 'Added',
    stockMovementHistory: 'Stock Movement History',
    noStockMovementHistory: 'No stock movement history available.',
    sold: 'Sold',
    restocked: 'Restocked',
    topSellingProducts: 'Top Selling Products',
    top5: 'Top 5',
    noSalesData: 'No sales data available yet.',
    highestStockValue: 'Highest Stock Value',
    lowStockProducts: 'Low Stock Products',
    products: 'Products',
    allProductsSufficientStock: 'All products have sufficient stock.',
    totalStockMovements: 'Total Stock Movements',
    totalMovements: 'Total Movements',
    salesAndRestockRecords: 'Sales and restock records',
    enterProductName: 'Enter product name',
    editProduct: 'Edit Product',
    addNewProduct: 'Add New Product',
    enterProductDetails: 'Enter the details to add a product to your inventory.',
    updateProduct: 'Update Product',
    addProduct: 'Add Product',
    cancel: 'Cancel',
    allProducts: 'All Products',
    productsInInventory: 'products in your inventory',
    searchProducts: 'Search products...',
    all: 'All',
    inStock: 'In Stock',
    exportInventory: 'Export Inventory',
    exportLowStock: 'Export Low Stock',
    noProductsFound: 'No products found.',
    stockValue: 'Stock Value',
    remaining: 'remaining',
    per: 'per',
    edit: 'Edit',
    delete: 'Delete',
    restock: 'Restock',
    addStockPrompt: 'How much stock would you like to add?',
    productUpdatedSuccessfully: 'Product updated successfully!',
    productAddedSuccessfully: 'Product added successfully!',
    confirmDeleteProduct: 'Are you sure you want to delete this product?',
    productDeletedSuccessfully: 'Product deleted successfully!',
    invalidRestockQuantity: 'Please enter a valid restock quantity.',
    restockProductNotFound: 'Product not found.',
    stockUpdatedSuccessfully: 'Stock updated successfully!',
    inventoryExportedSuccessfully: 'Inventory exported successfully!',
    noLowStockProductsFound: 'No low stock products found.',
    lowStockReportExportedSuccessfully: 'Low stock report exported successfully!',
    udhaarPageEyebrow: 'CREDIT MANAGEMENT',
    udhaarHeading: 'Manage customer credit.',
    udhaarDescription: 'Track customer balances and pending payments.',
    addNewUdhaar: 'Add New Credit',
    udhaarFormDescription: 'Record a customer’s pending payment.',
    udhaarAmount: 'Credit Amount (₹)',
    enterAmount: 'Enter amount',
    addUdhaar: 'Add Credit',
    customerUdhaar: 'Customer Credit',
    customerRecords: 'customer records',
    total: 'Total',
    paid: 'Paid',
    pending: 'Pending',
    paymentPlaceholder: 'Payment ₹',
    receivePayment: 'Receive Payment',
    invalidPaymentAmount: 'Please enter a valid payment amount.',
    maximumPayment: 'A maximum payment of ₹{amount} can be received.',
    paymentReceived: 'Payment of ₹{amount} received successfully from {name}.',
    udhaarAddedSuccessfully: 'Credit added successfully!',
    expensesPageEyebrow: 'EXPENSE MANAGEMENT',
    expensesHeading: 'Manage your shop expenses.',
    expensesDescription: 'Track your daily shop expenses.',
    recordNewExpense: 'Record New Expense',
    expenseTitle: 'Expense Title',
    expenseTitlePlaceholder: 'e.g. Electricity Bill',
    category: 'Category',
    other: 'Other',
    rent: 'Rent',
    electricity: 'Electricity',
    transport: 'Transport',
    stockPurchase: 'Stock Purchase',
    salary: 'Salary',
    maintenance: 'Maintenance',
    expenseAmount: 'Amount (₹)',
    enterExpenseAmount: 'Enter amount',
    expenseDescription: 'Description (Optional)',
    expenseDescriptionPlaceholder: 'Add expense details',
    recordExpense: 'Record Expense',
    expenseSummary: 'Expense Summary',
    expenseHistory: 'Expense History',
    noExpensesRecorded: 'No expenses recorded yet.',
    expenseRecordedSuccessfully: 'Expense successfully recorded!',
    invalidExpenseDetails: 'Please enter valid expense details.',
    reportsHeading: 'Business Reports',
    reportsDescription: 'Understand your shop’s financial performance.',
    recordedSales: 'Recorded sales',
    recordedExpenses: 'Recorded expenses',
    netProfit: 'Net Profit',
    estimatedSalesMinusExpenses: 'Estimated sales minus expenses',
    outstandingCustomerPayments: 'Outstanding customer payments',
    totalTransactions: 'Total Transactions',
    recordedTransactions: 'Recorded transactions',
    filteredSales: 'Filtered Sales',
    salesForSelectedDateFilter: 'Sales for selected date filter',
    weeklySales: 'Weekly Sales',
    last7DaysFromSelectedDate: 'Last 7 days from selected date',
    monthlySales: 'Monthly Sales',
    salesForSelectedMonth: 'Sales for selected month',
    salesTrend: 'Sales Trend',
    last7Days: 'Last 7 Days',
    sevenDaysEndingYesterday: '7 Days Ending Yesterday',
    sevenDaysEndingSelectedDate: '7 Days Ending Selected Date',
    noSalesDataAvailable: 'No sales data available yet.',
    bestSalesDay: 'Best Sales Day',
    highestSalesInLast7Days: 'Highest sales in the last 7 days',
    expenseCategories: 'Expense Categories',
    categoriesCount: 'Categories',
    noExpenseDataAvailable: 'No expense data available yet.',
    highestExpense: 'Highest Expense',
    topCustomers: 'Top Customers',
    noCustomerSalesDataAvailable: 'No customer sales data available yet.',
    totalPurchases: 'Total purchases',
    udhaarLeaderboard: 'Udhaar Leaderboard',
    noPendingUdhaarAvailable: 'No pending udhaar available.',
    paymentRecovery: 'Payment Recovery',
    totalRecovered: 'Total Recovered',
    smartBusinessInsights: 'Smart Business Insights',
    insightsCount: 'Insights',
    noBusinessInsightsAvailable: 'No business insights available right now.',
    mon: 'Monday',
    tue: 'Tuesday',
    wed: 'Wednesday',
    thu: 'Thursday',
    fri: 'Friday',
    sat: 'Saturday',
    sun: 'Sunday',
    restockAlert: 'Restock Alert',
    restockAlertMessage: '{count} products have low stock. Please consider restocking them.',
    udhaarAlert: 'Udhaar Alert',
    salesInsight: 'Sales Insight',
    salesInsightMessage: '{day} was your best sales day in the last 7 days.',
    expenseInsight: 'Expense Insight',
    expenseInsightMessage: 'Your highest expense is {name} (₹{amount}).',
    udhaarAlertMessage: '{name} has ₹{amount} pending.',
  },
  hinglish: {
    dashboard: 'Dashboard',
    sales: 'Sales',
    inventory: 'Inventory',
    today: 'Aaj',
    yesterday: 'Kal',
    allTime: 'All Time',
    udhaar: 'Udhaar',
    expenses: 'Kharcha',
    reports: 'Reports',
    welcome: 'Aaj aapki dukaan mein kya ho raha hai.',
    eyebrow: 'Aapka business ek nazar mein',
    description: 'Apni dukaan smartly sambhaliye. Bas boliye aur baaki hisaab hum sambhal lenge.',
    totalSales: 'Total Sales',
    totalExpenses: 'Total Kharcha',
    totalOrders: 'Total Orders',
    pendingUdhaar: 'Baaki Udhaar',
    lowStock: 'Kam Stock Wale Items',
    salesPageEyebrow: 'Sales Management',
    salesHeading: 'Apni sales manage karein.',
    salesDescription: 'Nayi sales record karein aur apne business ke transactions track karein.',
    recordNewSale: 'Nayi Sale Record Karein',
    saleFormDescription: 'Neeche apni sale ki details enter karein.',
    customerName: 'Customer Name',
    customerPlaceholder: 'Customer ka naam enter karein',
    productName: 'Product Name',
    selectProduct: 'Product select karein',
    available: 'available',
    quantity: 'Quantity',
    enterQuantity: 'Quantity enter karein',
    unit: 'Unit',
    kilogram: 'Kilogram (kg)',
    gram: 'Gram (g)',
    litre: 'Litre',
    millilitre: 'Millilitre (ml)',
    piece: 'Piece',
    packet: 'Packet',
    dozen: 'Dozen',
    pricePerUnit: 'Price per Unit (₹)',
    enterPrice: 'Price enter karein',
    totalSaleAmount: 'Total Sale Amount',
    recordSale: 'Sale Record Karein',
    allSales: 'All Sales',
    recentSalesRecords: 'Aapki recent sales records',
    inventoryPageEyebrow: 'Inventory Management',
    inventoryHeading: 'Apna stock manage karein.',
    inventoryDescription: 'Apne products, stock aur prices par nazar rakhein.',
    lowStockAlert: 'Low Stock Alert',
    stockRunningLow: 'ka stock kam ho raha hai. Please jaldi restock karein!',
    totalStockValue: 'Total Stock Value',
    currentInventoryWorth: 'Current inventory ki value',
    restockHistory: 'Restock History',
    records: 'Records',
    noRestockHistory: 'Abhi koi restock history available nahi hai.',
    added: 'Add kiya gaya',
    stockMovementHistory: 'Stock Movement History',
    noStockMovementHistory: 'Abhi koi stock movement history available nahi hai.',
    sold: 'Sell kiya gaya',
    restocked: 'Restock kiya gaya',
    topSellingProducts: 'Sabse zyada bikne wale products',
    top5: 'Top 5',
    noSalesData: 'Abhi tak sales data available nahi hai.',
    highestStockValue: 'Sabse zyada Stock Value',
    lowStockProducts: 'Low Stock Products',
    products: 'Products',
    allProductsSufficientStock: 'Sabhi products ka stock sufficient hai.',
    totalStockMovements: 'Total Stock Movements',
    totalMovements: 'Total Movements',
    salesAndRestockRecords: 'Sales aur restock records',
    enterProductName: 'Product ka naam enter karein',
    editProduct: 'Product Edit Karein',
    addNewProduct: 'Naya Product Add Karein',
    enterProductDetails: 'Apni inventory mein product add karne ke liye details enter karein.',
    updateProduct: 'Product Update Karein',
    addProduct: 'Product Add Karein',
    cancel: 'Cancel',
    allProducts: 'All Products',
    productsInInventory: 'Aapki inventory mein products',
    searchProducts: 'Products search karein...',
    all: 'All',
    inStock: 'In Stock',
    exportInventory: 'Inventory Export Karein',
    exportLowStock: 'Low Stock Export Karein',
    noProductsFound: 'Koi product nahi mila.',
    stockValue: 'Stock Value',
    remaining: 'remaining',
    per: 'per',
    edit: 'Edit',
    delete: 'Delete',
    restock: 'Restock',
    addStockPrompt: 'Kitna stock add karna hai?',
    productUpdatedSuccessfully: 'Product successfully update ho gaya!',
    productAddedSuccessfully: 'Product successfully add ho gaya!',
    confirmDeleteProduct: 'Kya aap sach mein is product ko delete karna chahte hain?',
    productDeletedSuccessfully: 'Product successfully delete ho gaya!',
    invalidRestockQuantity: 'Please restock ke liye valid quantity enter karein.',
    restockProductNotFound: 'Product nahi mila.',
    stockUpdatedSuccessfully: 'Stock successfully update ho gaya!',
    inventoryExportedSuccessfully: 'Inventory successfully export ho gayi!',
    noLowStockProductsFound: 'Koi low stock product nahi mila.',
    lowStockReportExportedSuccessfully: 'Low stock report successfully export ho gayi!',
    udhaarPageEyebrow: 'Udhaar Management',
    udhaarHeading: 'Apne customers ka udhaar manage karein.',
    udhaarDescription: 'Customers ka baaki udhaar aur pending payments track karein.',
    addNewUdhaar: 'Naya Udhaar Add Karein',
    udhaarFormDescription: 'Customer ka pending payment record karein.',
    udhaarAmount: 'Udhaar Amount (₹)',
    enterAmount: 'Amount enter karein',
    addUdhaar: 'Udhaar Add Karein',
    customerUdhaar: 'Customers ka Udhaar',
    customerRecords: 'customer records',
    total: 'Total',
    paid: 'Paid',
    pending: 'Baaki',
    paymentPlaceholder: 'Payment ₹',
    receivePayment: 'Payment Receive Karein',
    invalidPaymentAmount: 'Please payment ki valid amount enter karein.',
    maximumPayment: 'Maximum {amount} rupees ka hi payment receive kiya ja sakta hai.',
    paymentReceived: '{name} se {amount} rupees ka payment successfully receive ho gaya.',
    udhaarAddedSuccessfully: 'Udhaar successfully add ho gaya!',
    expensesPageEyebrow: 'Expense Management',
    expensesHeading: 'Apni shop ke expenses manage karein.',
    expensesDescription: 'Apni shop ke daily expenses track karein.',
    recordNewExpense: 'Naya Expense Record Karein',
    expenseTitle: 'Expense Title',
    expenseTitlePlaceholder: 'Jaise Electricity Bill',
    category: 'Category',
    other: 'Other',
    rent: 'Rent',
    electricity: 'Electricity',
    transport: 'Transport',
    stockPurchase: 'Stock Purchase',
    salary: 'Salary',
    maintenance: 'Maintenance',
    expenseAmount: 'Amount (₹)',
    enterExpenseAmount: 'Amount enter karein',
    expenseDescription: 'Description (Optional)',
    expenseDescriptionPlaceholder: 'Expense ki details add karein',
    recordExpense: 'Expense Record Karein',
    expenseSummary: 'Expense Summary',
    expenseHistory: 'Expense History',
    noExpensesRecorded: 'Abhi tak koi expense record nahi hua hai.',
    expenseRecordedSuccessfully: 'Expense successfully record ho gaya!',
    invalidExpenseDetails: 'Please expense ki sahi details enter karein.',
    reportsHeading: 'Business Reports',
    reportsDescription: 'Apni shop ki financial performance samjhein.',
    recordedSales: 'Recorded Sales',
    recordedExpenses: 'Recorded Expenses',
    netProfit: 'Net Profit',
    estimatedSalesMinusExpenses: 'Estimated sales mein se expenses minus karke',
    outstandingCustomerPayments: 'Customers ka pending payment',
    totalTransactions: 'Total Transactions',
    recordedTransactions: 'Recorded Transactions',
    filteredSales: 'Filtered Sales',
    salesForSelectedDateFilter: 'Selected date filter ki sales',
    weeklySales: 'Weekly Sales',
    last7DaysFromSelectedDate: 'Selected date se pichhle 7 din ki sales',
    monthlySales: 'Monthly Sales',
    salesForSelectedMonth: 'Selected month ki sales',
    salesTrend: 'Sales Trend',
    last7Days: 'Last 7 Days',
    sevenDaysEndingYesterday: 'Kal end hone wale pichhle 7 din',
    sevenDaysEndingSelectedDate: 'Selected date par end hone wale 7 din',
    noSalesDataAvailable: 'Abhi sales ka data available nahi hai.',
    bestSalesDay: 'Sabse achhi sales wala din',
    highestSalesInLast7Days: 'Pichhle 7 din ki highest sales',
    expenseCategories: 'Expense Categories',
    categoriesCount: 'Categories',
    noExpenseDataAvailable: 'Abhi expense ka data available nahi hai.',
    highestExpense: 'Highest Expense',
    topCustomers: 'Top Customers',
    noCustomerSalesDataAvailable: 'Abhi customer sales ka data available nahi hai.',
    totalPurchases: 'Total Purchases',
    udhaarLeaderboard: 'Udhaar Leaderboard',
    noPendingUdhaarAvailable: 'Abhi koi pending udhaar nahi hai.',
    paymentRecovery: 'Payment Recovery',
    totalRecovered: 'Total Recovered',
    smartBusinessInsights: 'Smart Business Insights',
    insightsCount: 'Insights',
    noBusinessInsightsAvailable: 'Abhi koi business insight available nahi hai.',
    mon: 'Somvaar',
    tue: 'Mangalvaar',
    wed: 'Budhvaar',
    thu: 'Guruvaar',
    fri: 'Shukravaar',
    sat: 'Shanivaar',
    sun: 'Ravivaar',
    restockAlert: 'Stock bharne ki chetavani',
    restockAlertMessage: '{count} products ka stock kam hai. Kripya stock dobara bharein.',
    udhaarAlert: 'Udhaar ki chetavani',
    salesInsight: 'Sales Insight',
    salesInsightMessage: 'Pichhle 7 din mein {day} ko sabse zyada sale hui.',
    expenseInsight: 'Expense Insight',
    expenseInsightMessage: 'Aapka sabse bada kharcha {name} hai (₹{amount}).',
    udhaarAlertMessage: '{name} ka ₹{amount} udhaar baaki hai.',
  },
  bn: {
    dashboard: 'ড্যাশবোর্ড',
    sales: 'বিক্রয়',
    inventory: 'ইনভেন্টরি',
    today: 'আজ',
    yesterday: 'গতকাল',
    allTime: 'সব সময়',
    udhaar: 'বাকি',
    expenses: 'খরচ',
    reports: 'রিপোর্ট',
    welcome: 'আজ আপনার ব্যবসায় কী ঘটছে।',
    eyebrow: 'এক নজরে আপনার ব্যবসা',
    description: 'সহজে আপনার দোকান পরিচালনা করুন। শুধু বলুন, হিসাবের দায়িত্ব আমাদের।',
    totalSales: 'মোট বিক্রয়',
    totalExpenses: 'মোট খরচ',
    totalOrders: 'মোট অর্ডার',
    pendingUdhaar: 'বাকি পাওনা',
    lowStock: 'কম স্টকের পণ্য',
    salesPageEyebrow: 'বিক্রয় ব্যবস্থাপনা',
    salesHeading: 'আপনার বিক্রয় পরিচালনা করুন।',
    salesDescription: 'নতুন বিক্রয় নথিভুক্ত করুন এবং আপনার ব্যবসার লেনদেনের হিসাব রাখুন।',
    recordNewSale: 'নতুন বিক্রয় নথিভুক্ত করুন',
    saleFormDescription: 'নিচে আপনার বিক্রয়ের বিবরণ লিখুন।',
    customerName: 'ক্রেতার নাম',
    customerPlaceholder: 'ক্রেতার নাম লিখুন',
    productName: 'পণ্যের নাম',
    selectProduct: 'একটি পণ্য নির্বাচন করুন',
    available: 'উপলব্ধ',
    quantity: 'পরিমাণ',
    enterQuantity: 'পরিমাণ লিখুন',
    unit: 'একক',
    kilogram: 'কিলোগ্রাম (kg)',
    gram: 'গ্রাম (g)',
    litre: 'লিটার',
    millilitre: 'মিলিলিটার (ml)',
    piece: 'পিস',
    packet: 'প্যাকেট',
    dozen: 'ডজন',
    pricePerUnit: 'প্রতি এককের দাম (₹)',
    enterPrice: 'দাম লিখুন',
    totalSaleAmount: 'মোট বিক্রয়ের পরিমাণ',
    recordSale: 'বিক্রয় নথিভুক্ত করুন',
    allSales: 'সমস্ত বিক্রয়',
    recentSalesRecords: 'আপনার সাম্প্রতিক বিক্রয়ের রেকর্ড',
    inventoryPageEyebrow: 'ইনভেন্টরি ব্যবস্থাপনা',
    inventoryHeading: 'আপনার স্টক পরিচালনা করুন।',
    inventoryDescription: 'আপনার পণ্য, স্টক এবং দামের উপর নজর রাখুন।',
    lowStockAlert: 'কম স্টকের সতর্কতা',
    stockRunningLow: 'এর স্টক কমে যাচ্ছে। অনুগ্রহ করে শীঘ্রই স্টক যোগ করুন!',
    totalStockValue: 'মোট স্টকের মূল্য',
    currentInventoryWorth: 'বর্তমান ইনভেন্টরির মূল্য',
    restockHistory: 'স্টক যোগ করার ইতিহাস',
    records: 'রেকর্ড',
    noRestockHistory: 'স্টক যোগ করার কোনো ইতিহাস নেই।',
    added: 'যোগ করা হয়েছে',
    stockMovementHistory: 'স্টক পরিবর্তনের ইতিহাস',
    noStockMovementHistory: 'স্টক পরিবর্তনের কোনো ইতিহাস নেই।',
    sold: 'বিক্রি হয়েছে',
    restocked: 'স্টক যোগ করা হয়েছে',
    topSellingProducts: 'সবচেয়ে বেশি বিক্রি হওয়া পণ্য',
    top5: 'শীর্ষ ৫',
    noSalesData: 'এখনও কোনো বিক্রির তথ্য নেই।',
    highestStockValue: 'সবচেয়ে বেশি স্টক মূল্য',
    lowStockProducts: 'কম স্টকের পণ্য',
    products: 'পণ্য',
    allProductsSufficientStock: 'সব পণ্যের পর্যাপ্ত স্টক রয়েছে।',
    totalStockMovements: 'মোট স্টক পরিবর্তন',
    totalMovements: 'মোট পরিবর্তন',
    salesAndRestockRecords: 'বিক্রি এবং স্টক যোগ করার রেকর্ড',
    enterProductName: 'পণ্যের নাম লিখুন',
    editProduct: 'পণ্য সম্পাদনা করুন',
    addNewProduct: 'নতুন পণ্য যোগ করুন',
    enterProductDetails: 'ইনভেন্টরিতে পণ্য যোগ করতে বিবরণ লিখুন।',
    updateProduct: 'পণ্য আপডেট করুন',
    addProduct: 'পণ্য যোগ করুন',
    cancel: 'বাতিল করুন',
    allProducts: 'সব পণ্য',
    productsInInventory: 'আপনার ইনভেন্টরির পণ্য',
    searchProducts: 'পণ্য খুঁজুন...',
    all: 'সব',
    inStock: 'স্টকে আছে',
    exportInventory: 'ইনভেন্টরি এক্সপোর্ট করুন',
    exportLowStock: 'কম স্টকের তালিকা এক্সপোর্ট করুন',
    noProductsFound: 'কোনো পণ্য পাওয়া যায়নি।',
    stockValue: 'স্টকের মূল্য',
    remaining: 'অবশিষ্ট',
    per: 'প্রতি',
    edit: 'সম্পাদনা',
    delete: 'মুছুন',
    restock: 'স্টক যোগ করুন',
    addStockPrompt: 'কত পরিমাণ স্টক যোগ করবেন?',
    productUpdatedSuccessfully: 'পণ্য সফলভাবে আপডেট হয়েছে!',
    productAddedSuccessfully: 'পণ্য সফলভাবে যোগ হয়েছে!',
    confirmDeleteProduct: 'আপনি কি নিশ্চিত যে এই পণ্যটি মুছে ফেলতে চান?',
    productDeletedSuccessfully: 'পণ্য সফলভাবে মুছে ফেলা হয়েছে!',
    invalidRestockQuantity: 'অনুগ্রহ করে স্টক যোগ করার জন্য সঠিক পরিমাণ লিখুন।',
    restockProductNotFound: 'পণ্য পাওয়া যায়নি।',
    stockUpdatedSuccessfully: 'স্টক সফলভাবে আপডেট হয়েছে!',
    inventoryExportedSuccessfully: 'ইনভেন্টরি সফলভাবে এক্সপোর্ট হয়েছে!',
    noLowStockProductsFound: 'কম স্টকের কোনো পণ্য পাওয়া যায়নি।',
    lowStockReportExportedSuccessfully: 'কম স্টকের রিপোর্ট সফলভাবে এক্সপোর্ট হয়েছে!',
    udhaarPageEyebrow: 'বাকি ব্যবস্থাপনা',
    udhaarHeading: 'গ্রাহকদের বাকি পরিচালনা করুন।',
    udhaarDescription: 'গ্রাহকদের বকেয়া এবং বাকি পেমেন্টের হিসাব রাখুন।',
    addNewUdhaar: 'নতুন বাকি যোগ করুন',
    udhaarFormDescription: 'গ্রাহকের বকেয়া পেমেন্টের তথ্য লিখুন।',
    udhaarAmount: 'বাকি টাকার পরিমাণ (₹)',
    enterAmount: 'টাকার পরিমাণ লিখুন',
    addUdhaar: 'বাকি যোগ করুন',
    customerUdhaar: 'গ্রাহকদের বাকি',
    customerRecords: 'জন গ্রাহকের রেকর্ড',
    total: 'মোট',
    paid: 'জমা',
    pending: 'বাকি',
    paymentPlaceholder: 'পেমেন্ট ₹',
    receivePayment: 'পেমেন্ট গ্রহণ করুন',
    invalidPaymentAmount: 'অনুগ্রহ করে সঠিক পেমেন্টের পরিমাণ লিখুন।',
    maximumPayment: 'সর্বোচ্চ {amount} টাকা পেমেন্ট গ্রহণ করা যাবে।',
    paymentReceived: '{name}-এর কাছ থেকে {amount} টাকা পেমেন্ট সফলভাবে গ্রহণ করা হয়েছে।',
    udhaarAddedSuccessfully: 'বাকি সফলভাবে যোগ করা হয়েছে!',
    expensesPageEyebrow: 'খরচ ব্যবস্থাপনা',
    expensesHeading: 'আপনার দোকানের খরচ পরিচালনা করুন।',
    expensesDescription: 'দোকানের প্রতিদিনের খরচের হিসাব রাখুন।',
    recordNewExpense: 'নতুন খরচ নথিভুক্ত করুন',
    expenseTitle: 'খরচের নাম',
    expenseTitlePlaceholder: 'যেমন বিদ্যুতের বিল',
    category: 'বিভাগ',
    other: 'অন্যান্য',
    rent: 'ভাড়া',
    electricity: 'বিদ্যুৎ',
    transport: 'পরিবহন',
    stockPurchase: 'স্টক কেনা',
    salary: 'বেতন',
    maintenance: 'রক্ষণাবেক্ষণ',
    expenseAmount: 'টাকার পরিমাণ (₹)',
    enterExpenseAmount: 'টাকার পরিমাণ লিখুন',
    expenseDescription: 'বিবরণ (ঐচ্ছিক)',
    expenseDescriptionPlaceholder: 'খরচের বিবরণ যোগ করুন',
    recordExpense: 'খরচ নথিভুক্ত করুন',
    expenseSummary: 'খরচের সারাংশ',
    expenseHistory: 'খরচের ইতিহাস',
    noExpensesRecorded: 'এখনও কোনো খরচ নথিভুক্ত করা হয়নি।',
    expenseRecordedSuccessfully: 'খরচ সফলভাবে নথিভুক্ত হয়েছে!',
    invalidExpenseDetails: 'অনুগ্রহ করে খরচের সঠিক তথ্য লিখুন।',
    reportsHeading: 'ব্যবসার রিপোর্ট',
    reportsDescription: 'আপনার দোকানের আর্থিক অবস্থা বুঝুন।',
    recordedSales: 'নথিভুক্ত বিক্রয়',
    recordedExpenses: 'নথিভুক্ত খরচ',
    netProfit: 'নিট লাভ',
    estimatedSalesMinusExpenses: 'আনুমানিক বিক্রয় থেকে খরচ বাদ দিয়ে',
    outstandingCustomerPayments: 'গ্রাহকদের বকেয়া পেমেন্ট',
    totalTransactions: 'মোট লেনদেন',
    recordedTransactions: 'নথিভুক্ত লেনদেন',
    filteredSales: 'ফিল্টার করা বিক্রয়',
    salesForSelectedDateFilter: 'নির্বাচিত তারিখ অনুযায়ী বিক্রয়',
    weeklySales: 'সাপ্তাহিক বিক্রয়',
    last7DaysFromSelectedDate: 'নির্বাচিত তারিখ থেকে গত ৭ দিনের বিক্রয়',
    monthlySales: 'মাসিক বিক্রয়',
    salesForSelectedMonth: 'নির্বাচিত মাসের বিক্রয়',
    salesTrend: 'বিক্রয়ের প্রবণতা',
    last7Days: 'গত ৭ দিন',
    sevenDaysEndingYesterday: 'গতকাল শেষ হওয়া ৭ দিন',
    sevenDaysEndingSelectedDate: 'নির্বাচিত তারিখে শেষ হওয়া ৭ দিন',
    noSalesDataAvailable: 'এখনও কোনো বিক্রয়ের তথ্য উপলব্ধ নেই।',
    bestSalesDay: 'সর্বোচ্চ বিক্রয়ের দিন',
    highestSalesInLast7Days: 'গত ৭ দিনের সর্বোচ্চ বিক্রয়',
    expenseCategories: 'খরচের বিভাগ',
    categoriesCount: 'বিভাগ',
    noExpenseDataAvailable: 'এখনও কোনো খরচের তথ্য উপলব্ধ নেই।',
    highestExpense: 'সর্বোচ্চ খরচ',
    topCustomers: 'শীর্ষ গ্রাহক',
    noCustomerSalesDataAvailable: 'এখনও গ্রাহকদের বিক্রয়ের কোনো তথ্য উপলব্ধ নেই।',
    totalPurchases: 'মোট কেনাকাটা',
    udhaarLeaderboard: 'বকেয়ার তালিকা',
    noPendingUdhaarAvailable: 'এখনও কোনো বকেয়া নেই।',
    paymentRecovery: 'পেমেন্ট আদায়',
    totalRecovered: 'মোট আদায়',
    smartBusinessInsights: 'স্মার্ট ব্যবসায়িক তথ্য',
    insightsCount: 'তথ্য',
    noBusinessInsightsAvailable: 'এই মুহূর্তে কোনো ব্যবসায়িক তথ্য উপলব্ধ নেই।',
    mon: 'সোমবার',
    tue: 'মঙ্গলবার',
    wed: 'বুধবার',
    thu: 'বৃহস্পতিবার',
    fri: 'শুক্রবার',
    sat: 'শনিবার',
    sun: 'রবিবার',
    restockAlert: 'স্টক পুনরায় পূরণের সতর্কতা',
    restockAlertMessage: '{count}টি পণ্যের স্টক কম। অনুগ্রহ করে আবার স্টক পূরণ করুন।',
    udhaarAlert: 'বাকির সতর্কতা',
    salesInsight: 'বিক্রির তথ্য',
    salesInsightMessage: 'গত ৭ দিনে {day} ছিল আপনার সর্বোচ্চ বিক্রির দিন।',
    expenseInsight: 'খরচের তথ্য',
    expenseInsightMessage: 'আপনার সবচেয়ে বেশি খরচ {name} (₹{amount})।',
    udhaarAlertMessage: '{name}-এর ₹{amount} বাকি রয়েছে।',
  },
  ta: {
    dashboard: 'டாஷ்போர்டு',
    sales: 'விற்பனை',
    inventory: 'சரக்கு',
    today: 'இன்று',
    yesterday: 'நேற்று',
    allTime: 'எல்லா நேரமும்',
    udhaar: 'கடன்',
    expenses: 'செலவுகள்',
    reports: 'அறிக்கைகள்',
    welcome: 'இன்று உங்கள் வணிகத்தில் என்ன நடக்கிறது.',
    eyebrow: 'உங்கள் வணிகம் ஒரே பார்வையில்',
    description: 'உங்கள் கடையை எளிதாக நிர்வகிக்கவும். பேசுங்கள், கணக்குகளை நாங்கள் பார்த்துக்கொள்கிறோம்.',
    totalSales: 'மொத்த விற்பனை',
    totalExpenses: 'மொத்த செலவுகள்',
    totalOrders: 'மொத்த ஆர்டர்கள்',
    pendingUdhaar: 'நிலுவைக் கடன்',
    lowStock: 'குறைந்த சரக்கு',
    salesPageEyebrow: 'விற்பனை மேலாண்மை',
    salesHeading: 'உங்கள் விற்பனையை நிர்வகிக்கவும்.',
    salesDescription: 'புதிய விற்பனையைப் பதிவு செய்து உங்கள் வணிகப் பரிவர்த்தனைகளைக் கண்காணிக்கவும்.',
    recordNewSale: 'புதிய விற்பனையைப் பதிவு செய்யவும்',
    saleFormDescription: 'உங்கள் விற்பனை விவரங்களை கீழே உள்ளிடவும்.',
    customerName: 'வாடிக்கையாளர் பெயர்',
    customerPlaceholder: 'வாடிக்கையாளர் பெயரை உள்ளிடவும்',
    productName: 'பொருளின் பெயர்',
    selectProduct: 'ஒரு பொருளைத் தேர்ந்தெடுக்கவும்',
    available: 'கிடைக்கிறது',
    quantity: 'அளவு',
    enterQuantity: 'அளவை உள்ளிடவும்',
    unit: 'அலகு',
    kilogram: 'கிலோகிராம் (kg)',
    gram: 'கிராம் (g)',
    litre: 'லிட்டர்',
    millilitre: 'மில்லிலிட்டர் (ml)',
    piece: 'துண்டு',
    packet: 'பொட்டலம்',
    dozen: 'டஜன்',
    pricePerUnit: 'ஒரு அலகின் விலை (₹)',
    enterPrice: 'விலையை உள்ளிடவும்',
    totalSaleAmount: 'மொத்த விற்பனைத் தொகை',
    recordSale: 'விற்பனையைப் பதிவு செய்யவும்',
    allSales: 'அனைத்து விற்பனைகளும்',
    recentSalesRecords: 'உங்கள் சமீபத்திய விற்பனைப் பதிவுகள்',
    inventoryPageEyebrow: 'சரக்கு மேலாண்மை',
    inventoryHeading: 'உங்கள் சரக்குகளை நிர்வகிக்கவும்.',
    inventoryDescription: 'உங்கள் பொருட்கள், சரக்கு மற்றும் விலைகளைக் கண்காணிக்கவும்.',
    lowStockAlert: 'குறைந்த சரக்கு எச்சரிக்கை',
    stockRunningLow: 'சரக்கு குறைந்து வருகிறது. விரைவில் மீண்டும் சரக்குகளை நிரப்பவும்!',
    totalStockValue: 'மொத்த சரக்கு மதிப்பு',
    currentInventoryWorth: 'தற்போதைய சரக்கின் மதிப்பு',
    restockHistory: 'சரக்கு நிரப்பிய வரலாறு',
    records: 'பதிவுகள்',
    noRestockHistory: 'சரக்கு நிரப்பிய வரலாறு எதுவும் இல்லை.',
    added: 'சேர்க்கப்பட்டது',
    stockMovementHistory: 'சரக்கு நகர்வு வரலாறு',
    noStockMovementHistory: 'சரக்கு நகர்வு வரலாறு எதுவும் இல்லை.',
    sold: 'விற்கப்பட்டது',
    restocked: 'சரக்கு நிரப்பப்பட்டது',
    topSellingProducts: 'அதிகம் விற்பனையாகும் பொருட்கள்',
    top5: 'முதல் 5',
    noSalesData: 'இதுவரை விற்பனைத் தரவு எதுவும் இல்லை.',
    highestStockValue: 'அதிக சரக்கு மதிப்பு',
    lowStockProducts: 'குறைந்த சரக்குள்ள பொருட்கள்',
    products: 'பொருட்கள்',
    allProductsSufficientStock: 'அனைத்துப் பொருட்களிலும் போதுமான சரக்கு உள்ளது.',
    totalStockMovements: 'மொத்த சரக்கு நகர்வுகள்',
    totalMovements: 'மொத்த நகர்வுகள்',
    salesAndRestockRecords: 'விற்பனை மற்றும் சரக்கு நிரப்பல் பதிவுகள்',
    enterProductName: 'பொருளின் பெயரை உள்ளிடவும்',
    editProduct: 'பொருளைத் திருத்தவும்',
    addNewProduct: 'புதிய பொருளைச் சேர்க்கவும்',
    enterProductDetails: 'உங்கள் சரக்குப் பட்டியலில் பொருளைச் சேர்க்க விவரங்களை உள்ளிடவும்.',
    updateProduct: 'பொருளைப் புதுப்பிக்கவும்',
    addProduct: 'பொருளைச் சேர்க்கவும்',
    cancel: 'ரத்து செய்யவும்',
    allProducts: 'அனைத்துப் பொருட்களும்',
    productsInInventory: 'உங்கள் சரக்குப் பட்டியலில் உள்ள பொருட்கள்',
    searchProducts: 'பொருட்களைத் தேடவும்...',
    all: 'அனைத்தும்',
    inStock: 'கையிருப்பில் உள்ளது',
    exportInventory: 'சரக்குப் பட்டியலை ஏற்றுமதி செய்யவும்',
    exportLowStock: 'குறைந்த சரக்குப் பட்டியலை ஏற்றுமதி செய்யவும்',
    noProductsFound: 'பொருட்கள் எதுவும் கிடைக்கவில்லை.',
    stockValue: 'சரக்கு மதிப்பு',
    remaining: 'மீதமுள்ளது',
    per: 'ஒன்றுக்கு',
    edit: 'திருத்து',
    delete: 'நீக்கு',
    restock: 'சரக்கை நிரப்பவும்',
    addStockPrompt: 'எவ்வளவு சரக்கைச் சேர்க்க விரும்புகிறீர்கள்?',
    productUpdatedSuccessfully: 'பொருள் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது!',
    productAddedSuccessfully: 'பொருள் வெற்றிகரமாகச் சேர்க்கப்பட்டது!',
    confirmDeleteProduct: 'இந்தப் பொருளை நிச்சயமாக நீக்க விரும்புகிறீர்களா?',
    productDeletedSuccessfully: 'பொருள் வெற்றிகரமாக நீக்கப்பட்டது!',
    invalidRestockQuantity: 'சரக்கை நிரப்ப சரியான அளவை உள்ளிடவும்.',
    restockProductNotFound: 'பொருள் கிடைக்கவில்லை.',
    stockUpdatedSuccessfully: 'சரக்கு வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது!',
    inventoryExportedSuccessfully: 'சரக்குப் பட்டியல் வெற்றிகரமாக ஏற்றுமதி செய்யப்பட்டது!',
    noLowStockProductsFound: 'குறைந்த சரக்குள்ள பொருட்கள் எதுவும் இல்லை.',
    lowStockReportExportedSuccessfully: 'குறைந்த சரக்கு அறிக்கை வெற்றிகரமாக ஏற்றுமதி செய்யப்பட்டது!',
    udhaarPageEyebrow: 'கடன் மேலாண்மை',
    udhaarHeading: 'வாடிக்கையாளர் கடனை நிர்வகிக்கவும்.',
    udhaarDescription: 'வாடிக்கையாளர்களின் நிலுவைத் தொகை மற்றும் செலுத்த வேண்டிய பணத்தைக் கண்காணிக்கவும்.',
    addNewUdhaar: 'புதிய கடனைச் சேர்க்கவும்',
    udhaarFormDescription: 'வாடிக்கையாளரின் நிலுவைப் பணத்தைப் பதிவு செய்யவும்.',
    udhaarAmount: 'கடன் தொகை (₹)',
    enterAmount: 'தொகையை உள்ளிடவும்',
    addUdhaar: 'கடனைச் சேர்க்கவும்',
    customerUdhaar: 'வாடிக்கையாளர் கடன்',
    customerRecords: 'வாடிக்கையாளர் பதிவுகள்',
    total: 'மொத்தம்',
    paid: 'செலுத்தியது',
    pending: 'நிலுவை',
    paymentPlaceholder: 'செலுத்தும் தொகை ₹',
    receivePayment: 'பணம் பெறவும்',
    invalidPaymentAmount: 'சரியான தொகையை உள்ளிடவும்.',
    maximumPayment: 'அதிகபட்சமாக {amount} ரூபாய் மட்டுமே பெற முடியும்.',
    paymentReceived: '{name} அவர்களிடமிருந்து {amount} ரூபாய் வெற்றிகரமாகப் பெறப்பட்டது.',
    udhaarAddedSuccessfully: 'கடன் வெற்றிகரமாகச் சேர்க்கப்பட்டது!',
    expensesPageEyebrow: 'செலவு மேலாண்மை',
    expensesHeading: 'உங்கள் கடைச் செலவுகளை நிர்வகிக்கவும்.',
    expensesDescription: 'உங்கள் கடையின் தினசரிச் செலவுகளைக் கண்காணிக்கவும்.',
    recordNewExpense: 'புதிய செலவைப் பதிவு செய்யவும்',
    expenseTitle: 'செலவின் பெயர்',
    expenseTitlePlaceholder: 'எ.கா. மின்சாரக் கட்டணம்',
    category: 'வகை',
    other: 'மற்றவை',
    rent: 'வாடகை',
    electricity: 'மின்சாரம்',
    transport: 'போக்குவரத்து',
    stockPurchase: 'சரக்கு கொள்முதல்',
    salary: 'சம்பளம்',
    maintenance: 'பராமரிப்பு',
    expenseAmount: 'தொகை (₹)',
    enterExpenseAmount: 'தொகையை உள்ளிடவும்',
    expenseDescription: 'விளக்கம் (விருப்பத்தேர்வு)',
    expenseDescriptionPlaceholder: 'செலவு விவரங்களைச் சேர்க்கவும்',
    recordExpense: 'செலவைப் பதிவு செய்யவும்',
    expenseSummary: 'செலவுச் சுருக்கம்',
    expenseHistory: 'செலவு வரலாறு',
    noExpensesRecorded: 'இதுவரை செலவுகள் எதுவும் பதிவு செய்யப்படவில்லை.',
    expenseRecordedSuccessfully: 'செலவு வெற்றிகரமாகப் பதிவு செய்யப்பட்டது!',
    invalidExpenseDetails: 'தயவுசெய்து செலவின் சரியான விவரங்களை உள்ளிடவும்.',
    reportsHeading: 'வணிக அறிக்கைகள்',
    reportsDescription: 'உங்கள் கடையின் நிதிச் செயல்திறனைப் புரிந்துகொள்ளுங்கள்.',
    recordedSales: 'பதிவுசெய்யப்பட்ட விற்பனை',
    recordedExpenses: 'பதிவுசெய்யப்பட்ட செலவுகள்',
    netProfit: 'நிகர லாபம்',
    estimatedSalesMinusExpenses: 'மதிப்பிடப்பட்ட விற்பனையிலிருந்து செலவுகளைக் கழித்தது',
    outstandingCustomerPayments: 'வாடிக்கையாளர்களிடமிருந்து வர வேண்டிய நிலுவைத் தொகை',
    totalTransactions: 'மொத்தப் பரிவர்த்தனைகள்',
    recordedTransactions: 'பதிவுசெய்யப்பட்ட பரிவர்த்தனைகள்',
    filteredSales: 'வடிகட்டப்பட்ட விற்பனை',
    salesForSelectedDateFilter: 'தேர்ந்தெடுக்கப்பட்ட தேதி வடிப்பானுக்கான விற்பனை',
    weeklySales: 'வாராந்திர விற்பனை',
    last7DaysFromSelectedDate: 'தேர்ந்தெடுக்கப்பட்ட தேதியிலிருந்து கடந்த 7 நாட்களின் விற்பனை',
    monthlySales: 'மாதாந்திர விற்பனை',
    salesForSelectedMonth: 'தேர்ந்தெடுக்கப்பட்ட மாதத்திற்கான விற்பனை',
    salesTrend: 'விற்பனைப் போக்கு',
    last7Days: 'கடந்த 7 நாட்கள்',
    sevenDaysEndingYesterday: 'நேற்றுடன் முடிவடைந்த கடந்த 7 நாட்கள்',
    sevenDaysEndingSelectedDate: 'தேர்ந்தெடுக்கப்பட்ட தேதியுடன் முடிவடைந்த 7 நாட்கள்',
    noSalesDataAvailable: 'இதுவரை விற்பனைத் தரவு எதுவும் இல்லை.',
    bestSalesDay: 'சிறந்த விற்பனை நாள்',
    highestSalesInLast7Days: 'கடந்த 7 நாட்களில் அதிகபட்ச விற்பனை',
    expenseCategories: 'செலவு வகைகள்',
    categoriesCount: 'வகைகள்',
    noExpenseDataAvailable: 'இதுவரை செலவுத் தரவு எதுவும் இல்லை.',
    highestExpense: 'அதிகபட்ச செலவு',
    topCustomers: 'முக்கிய வாடிக்கையாளர்கள்',
    noCustomerSalesDataAvailable: 'இதுவரை வாடிக்கையாளர் விற்பனைத் தரவு எதுவும் இல்லை.',
    totalPurchases: 'மொத்த கொள்முதல்',
    udhaarLeaderboard: 'கடன் பட்டியல்',
    noPendingUdhaarAvailable: 'நிலுவைக் கடன் எதுவும் இல்லை.',
    paymentRecovery: 'பணம் வசூல்',
    totalRecovered: 'மொத்தம் வசூலிக்கப்பட்டது',
    smartBusinessInsights: 'ஸ்மார்ட் வணிக நுண்ணறிவுகள்',
    insightsCount: 'நுண்ணறிவுகள்',
    noBusinessInsightsAvailable: 'தற்போது வணிக நுண்ணறிவுகள் எதுவும் இல்லை.',
    mon: 'திங்கள்',
    tue: 'செவ்வாய்',
    wed: 'புதன்',
    thu: 'வியாழன்',
    fri: 'வெள்ளி',
    sat: 'சனி',
    sun: 'ஞாயிறு',
    restockAlert: 'மீண்டும் இருப்பு நிரப்பும் எச்சரிக்கை',
    restockAlertMessage: '{count} பொருட்களின் இருப்பு குறைவாக உள்ளது. தயவுசெய்து மீண்டும் இருப்பை நிரப்பவும்.',
    udhaarAlert: 'கடன் எச்சரிக்கை',
    salesInsight: 'விற்பனை விவரம்',
    salesInsightMessage: 'கடந்த 7 நாட்களில் {day} உங்கள் அதிக விற்பனை நாளாக இருந்தது.',
    expenseInsight: 'செலவு விவரம்',
    expenseInsightMessage: 'உங்கள் அதிக செலவு {name} (₹{amount}).',
    udhaarAlertMessage: '{name} அவர்களுக்கு ₹{amount} நிலுவையில் உள்ளது.',
  },
  te: {
    dashboard: 'డాష్‌బోర్డ్',
    sales: 'అమ్మకాలు',
    inventory: 'నిల్వ',
    today: 'ఈరోజు',
    yesterday: 'నిన్న',
    allTime: 'అన్ని సమయాలు',
    udhaar: 'అప్పు',
    expenses: 'ఖర్చులు',
    reports: 'నివేదికలు',
    welcome: 'ఈరోజు మీ వ్యాపారంలో ఏమి జరుగుతోంది.',
    eyebrow: 'మీ వ్యాపారం ఒక చూపులో',
    description: 'మీ దుకాణాన్ని సులభంగా నిర్వహించండి. మీరు మాట్లాడండి, లెక్కలు మేము చూసుకుంటాం.',
    totalSales: 'మొత్తం అమ్మకాలు',
    totalExpenses: 'మొత్తం ఖర్చులు',
    totalOrders: 'మొత్తం ఆర్డర్లు',
    pendingUdhaar: 'పెండింగ్ అప్పు',
    lowStock: 'తక్కువ నిల్వ ఉన్న వస్తువులు',
    salesPageEyebrow: 'అమ్మకాల నిర్వహణ',
    salesHeading: 'మీ అమ్మకాలను నిర్వహించండి.',
    salesDescription: 'కొత్త అమ్మకాలను నమోదు చేసి మీ వ్యాపార లావాదేవీలను ట్రాక్ చేయండి.',
    recordNewSale: 'కొత్త అమ్మకాన్ని నమోదు చేయండి',
    saleFormDescription: 'మీ అమ్మకం వివరాలను క్రింద నమోదు చేయండి.',
    customerName: 'కస్టమర్ పేరు',
    customerPlaceholder: 'కస్టమర్ పేరును నమోదు చేయండి',
    productName: 'ఉత్పత్తి పేరు',
    selectProduct: 'ఒక ఉత్పత్తిని ఎంచుకోండి',
    available: 'అందుబాటులో ఉంది',
    quantity: 'పరిమాణం',
    enterQuantity: 'పరిమాణాన్ని నమోదు చేయండి',
    unit: 'యూనిట్',
    kilogram: 'కిలోగ్రామ్ (kg)',
    gram: 'గ్రామ్ (g)',
    litre: 'లీటర్',
    millilitre: 'మిల్లీలీటర్ (ml)',
    piece: 'ముక్క',
    packet: 'ప్యాకెట్',
    dozen: 'డజన్',
    pricePerUnit: 'ఒక్కో యూనిట్ ధర (₹)',
    enterPrice: 'ధరను నమోదు చేయండి',
    totalSaleAmount: 'మొత్తం అమ్మకం మొత్తం',
    recordSale: 'అమ్మకాన్ని నమోదు చేయండి',
    allSales: 'అన్ని అమ్మకాలు',
    recentSalesRecords: 'మీ ఇటీవలి అమ్మకాల రికార్డులు',
    inventoryPageEyebrow: 'నిల్వ నిర్వహణ',
    inventoryHeading: 'మీ నిల్వలను నిర్వహించండి.',
    inventoryDescription: 'మీ ఉత్పత్తులు, నిల్వలు మరియు ధరలను పర్యవేక్షించండి.',
    lowStockAlert: 'తక్కువ నిల్వ హెచ్చరిక',
    stockRunningLow: 'నిల్వ తగ్గుతోంది. దయచేసి త్వరలోనే మళ్లీ నిల్వను జోడించండి!',
    totalStockValue: 'మొత్తం నిల్వ విలువ',
    currentInventoryWorth: 'ప్రస్తుత నిల్వ విలువ',
    restockHistory: 'నిల్వ జోడించిన చరిత్ర',
    records: 'రికార్డులు',
    noRestockHistory: 'నిల్వ జోడించిన చరిత్ర ఏదీ లేదు.',
    added: 'జోడించబడింది',
    stockMovementHistory: 'నిల్వ మార్పుల చరిత్ర',
    noStockMovementHistory: 'నిల్వ మార్పుల చరిత్ర ఏదీ లేదు.',
    sold: 'అమ్మబడింది',
    restocked: 'నిల్వ జోడించబడింది',
    topSellingProducts: 'అత్యధికంగా అమ్ముడైన ఉత్పత్తులు',
    top5: 'టాప్ 5',
    noSalesData: 'ఇంకా అమ్మకాల సమాచారం ఏదీ లేదు.',
    highestStockValue: 'అత్యధిక నిల్వ విలువ',
    lowStockProducts: 'తక్కువ నిల్వ ఉన్న ఉత్పత్తులు',
    products: 'ఉత్పత్తులు',
    allProductsSufficientStock: 'అన్ని ఉత్పత్తులకు సరిపడా నిల్వ ఉంది.',
    totalStockMovements: 'మొత్తం నిల్వ మార్పులు',
    totalMovements: 'మొత్తం మార్పులు',
    salesAndRestockRecords: 'అమ్మకాలు మరియు నిల్వ జోడింపు రికార్డులు',
    enterProductName: 'ఉత్పత్తి పేరును నమోదు చేయండి',
    editProduct: 'ఉత్పత్తిని సవరించండి',
    addNewProduct: 'కొత్త ఉత్పత్తిని జోడించండి',
    enterProductDetails: 'మీ నిల్వల జాబితాలో ఉత్పత్తిని జోడించడానికి వివరాలను నమోదు చేయండి.',
    updateProduct: 'ఉత్పత్తిని నవీకరించండి',
    addProduct: 'ఉత్పత్తిని జోడించండి',
    cancel: 'రద్దు చేయండి',
    allProducts: 'అన్ని ఉత్పత్తులు',
    productsInInventory: 'మీ నిల్వల జాబితాలోని ఉత్పత్తులు',
    searchProducts: 'ఉత్పత్తులను వెతకండి...',
    all: 'అన్నీ',
    inStock: 'నిల్వలో ఉన్నాయి',
    exportInventory: 'నిల్వల జాబితాను ఎగుమతి చేయండి',
    exportLowStock: 'తక్కువ నిల్వ జాబితాను ఎగుమతి చేయండి',
    noProductsFound: 'ఉత్పత్తులు ఏవీ కనుగొనబడలేదు.',
    stockValue: 'నిల్వ విలువ',
    remaining: 'మిగిలినవి',
    per: 'ప్రతి',
    edit: 'సవరించండి',
    delete: 'తొలగించండి',
    restock: 'నిల్వను జోడించండి',
    addStockPrompt: 'ఎంత నిల్వను జోడించాలనుకుంటున్నారు?',
    productUpdatedSuccessfully: 'ఉత్పత్తి విజయవంతంగా నవీకరించబడింది!',
    productAddedSuccessfully: 'ఉత్పత్తి విజయవంతంగా జోడించబడింది!',
    confirmDeleteProduct: 'మీరు ఖచ్చితంగా ఈ ఉత్పత్తిని తొలగించాలనుకుంటున్నారా?',
    productDeletedSuccessfully: 'ఉత్పత్తి విజయవంతంగా తొలగించబడింది!',
    invalidRestockQuantity: 'దయచేసి నిల్వను జోడించడానికి సరైన పరిమాణాన్ని నమోదు చేయండి.',
    restockProductNotFound: 'ఉత్పత్తి కనుగొనబడలేదు.',
    stockUpdatedSuccessfully: 'నిల్వ విజయవంతంగా నవీకరించబడింది!',
    inventoryExportedSuccessfully: 'నిల్వల జాబితా విజయవంతంగా ఎగుమతి చేయబడింది!',
    noLowStockProductsFound: 'తక్కువ నిల్వ ఉన్న ఉత్పత్తులు ఏవీ లేవు.',
    lowStockReportExportedSuccessfully: 'తక్కువ నిల్వ నివేదిక విజయవంతంగా ఎగుమతి చేయబడింది!',
    udhaarPageEyebrow: 'అప్పుల నిర్వహణ',
    udhaarHeading: 'కస్టమర్ల అప్పులను నిర్వహించండి.',
    udhaarDescription: 'కస్టమర్ల బకాయిలు మరియు పెండింగ్ చెల్లింపులను ట్రాక్ చేయండి.',
    addNewUdhaar: 'కొత్త అప్పును జోడించండి',
    udhaarFormDescription: 'కస్టమర్ పెండింగ్ చెల్లింపు వివరాలను నమోదు చేయండి.',
    udhaarAmount: 'అప్పు మొత్తం (₹)',
    enterAmount: 'మొత్తాన్ని నమోదు చేయండి',
    addUdhaar: 'అప్పును జోడించండి',
    customerUdhaar: 'కస్టమర్ల అప్పులు',
    customerRecords: 'కస్టమర్ రికార్డులు',
    total: 'మొత్తం',
    paid: 'చెల్లించిన మొత్తం',
    pending: 'బకాయి',
    paymentPlaceholder: 'చెల్లింపు ₹',
    receivePayment: 'చెల్లింపును స్వీకరించండి',
    invalidPaymentAmount: 'దయచేసి సరైన చెల్లింపు మొత్తాన్ని నమోదు చేయండి.',
    maximumPayment: 'గరిష్టంగా {amount} రూపాయలు మాత్రమే స్వీకరించగలరు.',
    paymentReceived: '{name} నుండి {amount} రూపాయల చెల్లింపు విజయవంతంగా స్వీకరించబడింది.',
    udhaarAddedSuccessfully: 'అప్పు విజయవంతంగా జోడించబడింది!',
    expensesPageEyebrow: 'ఖర్చుల నిర్వహణ',
    expensesHeading: 'మీ దుకాణ ఖర్చులను నిర్వహించండి.',
    expensesDescription: 'మీ దుకాణం రోజువారీ ఖర్చులను ట్రాక్ చేయండి.',
    recordNewExpense: 'కొత్త ఖర్చును నమోదు చేయండి',
    expenseTitle: 'ఖర్చు పేరు',
    expenseTitlePlaceholder: 'ఉదా. విద్యుత్ బిల్లు',
    category: 'వర్గం',
    other: 'ఇతర',
    rent: 'అద్దె',
    electricity: 'విద్యుత్',
    transport: 'రవాణా',
    stockPurchase: 'నిల్వ కొనుగోలు',
    salary: 'జీతం',
    maintenance: 'నిర్వహణ',
    expenseAmount: 'మొత్తం (₹)',
    enterExpenseAmount: 'మొత్తాన్ని నమోదు చేయండి',
    expenseDescription: 'వివరణ (ఐచ్ఛికం)',
    expenseDescriptionPlaceholder: 'ఖర్చు వివరాలను జోడించండి',
    recordExpense: 'ఖర్చును నమోదు చేయండి',
    expenseSummary: 'ఖర్చుల సారాంశం',
    expenseHistory: 'ఖర్చుల చరిత్ర',
    noExpensesRecorded: 'ఇంకా ఎలాంటి ఖర్చులు నమోదు కాలేదు.',
    expenseRecordedSuccessfully: 'ఖర్చు విజయవంతంగా నమోదు చేయబడింది!',
    invalidExpenseDetails: 'దయచేసి ఖర్చు వివరాలను సరిగ్గా నమోదు చేయండి.',
    reportsHeading: 'వ్యాపార నివేదికలు',
    reportsDescription: 'మీ దుకాణం ఆర్థిక పనితీరును అర్థం చేసుకోండి.',
    recordedSales: 'నమోదైన అమ్మకాలు',
    recordedExpenses: 'నమోదైన ఖర్చులు',
    netProfit: 'నికర లాభం',
    estimatedSalesMinusExpenses: 'అంచనా అమ్మకాల నుండి ఖర్చులను తీసివేసిన మొత్తం',
    outstandingCustomerPayments: 'కస్టమర్ల నుండి రావాల్సిన బకాయి చెల్లింపులు',
    totalTransactions: 'మొత్తం లావాదేవీలు',
    recordedTransactions: 'నమోదైన లావాదేవీలు',
    filteredSales: 'ఫిల్టర్ చేసిన అమ్మకాలు',
    salesForSelectedDateFilter: 'ఎంచుకున్న తేదీ ఫిల్టర్ ప్రకారం అమ్మకాలు',
    weeklySales: 'వారపు అమ్మకాలు',
    last7DaysFromSelectedDate: 'ఎంచుకున్న తేదీ నుండి గత 7 రోజుల అమ్మకాలు',
    monthlySales: 'నెలవారీ అమ్మకాలు',
    salesForSelectedMonth: 'ఎంచుకున్న నెల అమ్మకాలు',
    salesTrend: 'అమ్మకాల ధోరణి',
    last7Days: 'గత 7 రోజులు',
    sevenDaysEndingYesterday: 'నిన్నటితో ముగిసిన గత 7 రోజులు',
    sevenDaysEndingSelectedDate: 'ఎంచుకున్న తేదీతో ముగిసిన 7 రోజులు',
    noSalesDataAvailable: 'ఇంకా అమ్మకాల సమాచారం అందుబాటులో లేదు.',
    bestSalesDay: 'అత్యధిక అమ్మకాలు జరిగిన రోజు',
    highestSalesInLast7Days: 'గత 7 రోజుల్లో అత్యధిక అమ్మకాలు',
    expenseCategories: 'ఖర్చుల వర్గాలు',
    categoriesCount: 'వర్గాలు',
    noExpenseDataAvailable: 'ఇంకా ఖర్చుల సమాచారం అందుబాటులో లేదు.',
    highestExpense: 'అత్యధిక ఖర్చు',
    topCustomers: 'ముఖ్య కస్టమర్లు',
    noCustomerSalesDataAvailable: 'ఇంకా కస్టమర్ల అమ్మకాల సమాచారం అందుబాటులో లేదు.',
    totalPurchases: 'మొత్తం కొనుగోళ్లు',
    udhaarLeaderboard: 'అప్పుల జాబితా',
    noPendingUdhaarAvailable: 'ప్రస్తుతం బకాయి అప్పులు ఏవీ లేవు.',
    paymentRecovery: 'చెల్లింపుల వసూలు',
    totalRecovered: 'మొత్తం వసూలైన మొత్తం',
    smartBusinessInsights: 'స్మార్ట్ వ్యాపార విశ్లేషణలు',
    insightsCount: 'విశ్లేషణలు',
    noBusinessInsightsAvailable: 'ప్రస్తుతం వ్యాపార విశ్లేషణలు ఏవీ అందుబాటులో లేవు.',
    mon: 'సోమవారం',
    tue: 'మంగళవారం',
    wed: 'బుధవారం',
    thu: 'గురువారం',
    fri: 'శుక్రవారం',
    sat: 'శనివారం',
    sun: 'ఆదివారం',
    restockAlert: 'స్టాక్ తిరిగి నింపే హెచ్చరిక',
    restockAlertMessage: '{count} ఉత్పత్తుల స్టాక్ తక్కువగా ఉంది. దయచేసి మళ్లీ స్టాక్ నింపండి.',
    udhaarAlert: 'బాకీ హెచ్చరిక',
    salesInsight: 'అమ్మకాల వివరాలు',
    salesInsightMessage: 'గత 7 రోజుల్లో {day} మీ అత్యధిక అమ్మకాల రోజు.',
    expenseInsight: 'ఖర్చు వివరాలు',
    expenseInsightMessage: 'మీ అత్యధిక ఖర్చు {name} (₹{amount}).',
    udhaarAlertMessage: '{name} వద్ద ₹{amount} బాకీ ఉంది.',
  },
  mr: {
    dashboard: 'डॅशबोर्ड',
    sales: 'विक्री',
    inventory: 'साठा',
    today: 'आज',
    yesterday: 'काल',
    allTime: 'सर्व वेळ',
    udhaar: 'उधारी',
    expenses: 'खर्च',
    reports: 'अहवाल',
    welcome: 'आज तुमच्या व्यवसायात काय घडत आहे.',
    eyebrow: 'तुमचा व्यवसाय एका नजरेत',
    description: 'तुमचे दुकान सहजपणे सांभाळा. फक्त बोला, हिशोब आम्ही सांभाळू.',
    totalSales: 'एकूण विक्री',
    totalExpenses: 'एकूण खर्च',
    totalOrders: 'एकूण ऑर्डर',
    pendingUdhaar: 'बाकी उधारी',
    lowStock: 'कमी साठा असलेल्या वस्तू',
    salesPageEyebrow: 'विक्री व्यवस्थापन',
    salesHeading: 'तुमची विक्री व्यवस्थापित करा.',
    salesDescription: 'नवीन विक्री नोंदवा आणि तुमच्या व्यवसायातील व्यवहारांचा मागोवा घ्या.',
    recordNewSale: 'नवीन विक्री नोंदवा',
    saleFormDescription: 'खाली तुमच्या विक्रीचा तपशील भरा.',
    customerName: 'ग्राहकाचे नाव',
    customerPlaceholder: 'ग्राहकाचे नाव टाका',
    productName: 'उत्पादनाचे नाव',
    selectProduct: 'उत्पादन निवडा',
    available: 'उपलब्ध',
    quantity: 'प्रमाण',
    enterQuantity: 'प्रमाण टाका',
    unit: 'एकक',
    kilogram: 'किलोग्रॅम (kg)',
    gram: 'ग्रॅम (g)',
    litre: 'लिटर',
    millilitre: 'मिलिलिटर (ml)',
    piece: 'नग',
    packet: 'पॅकेट',
    dozen: 'डझन',
    pricePerUnit: 'प्रति एकक किंमत (₹)',
    enterPrice: 'किंमत टाका',
    totalSaleAmount: 'एकूण विक्री रक्कम',
    recordSale: 'विक्री नोंदवा',
    allSales: 'सर्व विक्री',
    recentSalesRecords: 'तुमच्या अलीकडील विक्रीच्या नोंदी',
    inventoryPageEyebrow: 'साठा व्यवस्थापन',
    inventoryHeading: 'तुमचा साठा व्यवस्थापित करा.',
    inventoryDescription: 'तुमची उत्पादने, साठा आणि किमती यांवर लक्ष ठेवा.',
    lowStockAlert: 'कमी साठ्याचा इशारा',
    stockRunningLow: 'साठा कमी होत आहे. कृपया लवकरच पुन्हा साठा भरा!',
    totalStockValue: 'एकूण साठ्याचे मूल्य',
    currentInventoryWorth: 'सध्याच्या साठ्याचे मूल्य',
    restockHistory: 'साठा भरण्याचा इतिहास',
    records: 'नोंदी',
    noRestockHistory: 'साठा भरण्याचा कोणताही इतिहास उपलब्ध नाही.',
    added: 'जोडले',
    stockMovementHistory: 'साठ्यातील बदलांचा इतिहास',
    noStockMovementHistory: 'साठ्यातील बदलांचा कोणताही इतिहास उपलब्ध नाही.',
    sold: 'विकले',
    restocked: 'साठा भरला',
    topSellingProducts: 'सर्वाधिक विकली जाणारी उत्पादने',
    top5: 'टॉप ५',
    noSalesData: 'अद्याप विक्रीची कोणतीही माहिती उपलब्ध नाही.',
    highestStockValue: 'सर्वाधिक साठा मूल्य',
    lowStockProducts: 'कमी साठा असलेली उत्पादने',
    products: 'उत्पादने',
    allProductsSufficientStock: 'सर्व उत्पादनांचा साठा पुरेसा आहे.',
    totalStockMovements: 'साठ्यातील एकूण बदल',
    totalMovements: 'एकूण बदल',
    salesAndRestockRecords: 'विक्री आणि साठा भरण्याच्या नोंदी',
    enterProductName: 'उत्पादनाचे नाव टाका',
    editProduct: 'उत्पादन संपादित करा',
    addNewProduct: 'नवीन उत्पादन जोडा',
    enterProductDetails: 'तुमच्या साठ्यात उत्पादन जोडण्यासाठी तपशील भरा.',
    updateProduct: 'उत्पादन अपडेट करा',
    addProduct: 'उत्पादन जोडा',
    cancel: 'रद्द करा',
    allProducts: 'सर्व उत्पादने',
    productsInInventory: 'तुमच्या साठ्यातील उत्पादने',
    searchProducts: 'उत्पादने शोधा...',
    all: 'सर्व',
    inStock: 'साठ्यात उपलब्ध',
    exportInventory: 'साठ्याची यादी एक्सपोर्ट करा',
    exportLowStock: 'कमी साठ्याची यादी एक्सपोर्ट करा',
    noProductsFound: 'कोणतीही उत्पादने सापडली नाहीत.',
    stockValue: 'साठ्याचे मूल्य',
    remaining: 'शिल्लक',
    per: 'प्रति',
    edit: 'संपादित करा',
    delete: 'हटवा',
    restock: 'साठा भरा',
    addStockPrompt: 'किती साठा जोडायचा आहे?',
    productUpdatedSuccessfully: 'उत्पादन यशस्वीरित्या अपडेट झाले!',
    productAddedSuccessfully: 'उत्पादन यशस्वीरित्या जोडले!',
    confirmDeleteProduct: 'तुम्हाला हे उत्पादन नक्की हटवायचे आहे का?',
    productDeletedSuccessfully: 'उत्पादन यशस्वीरित्या हटवले!',
    invalidRestockQuantity: 'कृपया साठा भरण्यासाठी योग्य प्रमाण टाका.',
    restockProductNotFound: 'उत्पादन सापडले नाही.',
    stockUpdatedSuccessfully: 'साठा यशस्वीरित्या अपडेट झाला!',
    inventoryExportedSuccessfully: 'साठ्याची यादी यशस्वीरित्या एक्सपोर्ट झाली!',
    noLowStockProductsFound: 'कमी साठा असलेली कोणतीही उत्पादने सापडली नाहीत.',
    lowStockReportExportedSuccessfully: 'कमी साठ्याचा अहवाल यशस्वीरित्या एक्सपोर्ट झाला!',
    udhaarPageEyebrow: 'उधारी व्यवस्थापन',
    udhaarHeading: 'ग्राहकांची उधारी व्यवस्थापित करा.',
    udhaarDescription: 'ग्राहकांची बाकी रक्कम आणि प्रलंबित पेमेंटचा मागोवा घ्या.',
    addNewUdhaar: 'नवीन उधारी जोडा',
    udhaarFormDescription: 'ग्राहकाच्या बाकी पेमेंटची नोंद करा.',
    udhaarAmount: 'उधारीची रक्कम (₹)',
    enterAmount: 'रक्कम टाका',
    addUdhaar: 'उधारी जोडा',
    customerUdhaar: 'ग्राहकांची उधारी',
    customerRecords: 'ग्राहकांच्या नोंदी',
    total: 'एकूण',
    paid: 'जमा रक्कम',
    pending: 'बाकी',
    paymentPlaceholder: 'पेमेंट ₹',
    receivePayment: 'पेमेंट स्वीकारा',
    invalidPaymentAmount: 'कृपया पेमेंटची योग्य रक्कम टाका.',
    maximumPayment: 'जास्तीत जास्त {amount} रुपयेच पेमेंट स्वीकारता येईल.',
    paymentReceived: '{name} यांच्याकडून {amount} रुपये पेमेंट यशस्वीरित्या स्वीकारले.',
    udhaarAddedSuccessfully: 'उधारी यशस्वीरित्या जोडली!',
    expensesPageEyebrow: 'खर्च व्यवस्थापन',
    expensesHeading: 'तुमच्या दुकानाचा खर्च व्यवस्थापित करा.',
    expensesDescription: 'तुमच्या दुकानाच्या रोजच्या खर्चाचा हिशोब ठेवा.',
    recordNewExpense: 'नवीन खर्च नोंदवा',
    expenseTitle: 'खर्चाचे नाव',
    expenseTitlePlaceholder: 'उदा. वीज बिल',
    category: 'श्रेणी',
    other: 'इतर',
    rent: 'भाडे',
    electricity: 'वीज',
    transport: 'वाहतूक',
    stockPurchase: 'साठा खरेदी',
    salary: 'पगार',
    maintenance: 'देखभाल',
    expenseAmount: 'रक्कम (₹)',
    enterExpenseAmount: 'रक्कम टाका',
    expenseDescription: 'वर्णन (ऐच्छिक)',
    expenseDescriptionPlaceholder: 'खर्चाचा तपशील जोडा',
    recordExpense: 'खर्च नोंदवा',
    expenseSummary: 'खर्चाचा सारांश',
    expenseHistory: 'खर्चाचा इतिहास',
    noExpensesRecorded: 'अद्याप कोणताही खर्च नोंदवलेला नाही.',
    expenseRecordedSuccessfully: 'खर्च यशस्वीरित्या नोंदवला गेला!',
    invalidExpenseDetails: 'कृपया खर्चाची योग्य माहिती भरा.',
    reportsHeading: 'व्यवसाय अहवाल',
    reportsDescription: 'तुमच्या दुकानाची आर्थिक कामगिरी समजून घ्या.',
    recordedSales: 'नोंदवलेली विक्री',
    recordedExpenses: 'नोंदवलेला खर्च',
    netProfit: 'निव्वळ नफा',
    estimatedSalesMinusExpenses: 'अंदाजित विक्रीतून खर्च वजा केल्यानंतर',
    outstandingCustomerPayments: 'ग्राहकांकडून येणे बाकी असलेली रक्कम',
    totalTransactions: 'एकूण व्यवहार',
    recordedTransactions: 'नोंदवलेले व्यवहार',
    filteredSales: 'फिल्टर केलेली विक्री',
    salesForSelectedDateFilter: 'निवडलेल्या तारीख फिल्टरनुसार विक्री',
    weeklySales: 'साप्ताहिक विक्री',
    last7DaysFromSelectedDate: 'निवडलेल्या तारखेपासून मागील ७ दिवसांची विक्री',
    monthlySales: 'मासिक विक्री',
    salesForSelectedMonth: 'निवडलेल्या महिन्याची विक्री',
    salesTrend: 'विक्रीचा कल',
    last7Days: 'मागील ७ दिवस',
    sevenDaysEndingYesterday: 'काल संपलेले मागील ७ दिवस',
    sevenDaysEndingSelectedDate: 'निवडलेल्या तारखेला संपणारे ७ दिवस',
    noSalesDataAvailable: 'अद्याप विक्रीची कोणतीही माहिती उपलब्ध नाही.',
    bestSalesDay: 'सर्वाधिक विक्रीचा दिवस',
    highestSalesInLast7Days: 'मागील ७ दिवसांतील सर्वाधिक विक्री',
    expenseCategories: 'खर्चाच्या श्रेणी',
    categoriesCount: 'श्रेणी',
    noExpenseDataAvailable: 'अद्याप खर्चाची कोणतीही माहिती उपलब्ध नाही.',
    highestExpense: 'सर्वाधिक खर्च',
    topCustomers: 'प्रमुख ग्राहक',
    noCustomerSalesDataAvailable: 'अद्याप ग्राहकांच्या विक्रीची कोणतीही माहिती उपलब्ध नाही.',
    totalPurchases: 'एकूण खरेदी',
    udhaarLeaderboard: 'उधारीची यादी',
    noPendingUdhaarAvailable: 'सध्या कोणतीही उधारी बाकी नाही.',
    paymentRecovery: 'पेमेंट वसुली',
    totalRecovered: 'एकूण वसूल झालेली रक्कम',
    smartBusinessInsights: 'स्मार्ट व्यवसाय माहिती',
    insightsCount: 'माहिती',
    noBusinessInsightsAvailable: 'सध्या व्यवसायाशी संबंधित कोणतीही माहिती उपलब्ध नाही.',
    mon: 'सोमवार',
    tue: 'मंगळवार',
    wed: 'बुधवार',
    thu: 'गुरुवार',
    fri: 'शुक्रवार',
    sat: 'शनिवार',
    sun: 'रविवार',
    restockAlert: 'साठा पुन्हा भरण्याची सूचना',
    restockAlertMessage: '{count} उत्पादनांचा साठा कमी आहे. कृपया पुन्हा साठा भरा.',
    udhaarAlert: 'उधारीची सूचना',
    salesInsight: 'विक्रीची माहिती',
    salesInsightMessage: 'गेल्या 7 दिवसांत {day} हा तुमचा सर्वाधिक विक्रीचा दिवस होता.',
    expenseInsight: 'खर्चाचा तपशील',
    expenseInsightMessage: 'तुमचा सर्वाधिक खर्च {name} (₹{amount}) आहे.',
    udhaarAlertMessage: '{name} यांचे ₹{amount} उधार बाकी आहे.',
  },
  gu: {
    dashboard: 'ડેશબોર્ડ',
    sales: 'વેચાણ',
    inventory: 'સ્ટોક',
    today: 'આજે',
    yesterday: 'ગઈકાલે',
    allTime: 'બધો સમય',
    udhaar: 'ઉધાર',
    expenses: 'ખર્ચ',
    reports: 'અહેવાલ',
    welcome: 'આજે તમારા વ્યવસાયમાં શું થઈ રહ્યું છે.',
    eyebrow: 'તમારો વ્યવસાય એક નજરમાં',
    description: 'તમારી દુકાન સરળતાથી ચલાવો. ફક્ત બોલો, હિસાબ અમે સંભાળીશું.',
    totalSales: 'કુલ વેચાણ',
    totalExpenses: 'કુલ ખર્ચ',
    totalOrders: 'કુલ ઓર્ડર',
    pendingUdhaar: 'બાકી ઉધાર',
    lowStock: 'ઓછો સ્ટોક ધરાવતી વસ્તુઓ',
    salesPageEyebrow: 'વેચાણ વ્યવસ્થાપન',
    salesHeading: 'તમારા વેચાણનું સંચાલન કરો.',
    salesDescription: 'નવું વેચાણ નોંધો અને તમારા વ્યવસાયના વ્યવહારો પર નજર રાખો.',
    recordNewSale: 'નવું વેચાણ નોંધો',
    saleFormDescription: 'નીચે તમારા વેચાણની વિગતો દાખલ કરો.',
    customerName: 'ગ્રાહકનું નામ',
    customerPlaceholder: 'ગ્રાહકનું નામ દાખલ કરો',
    productName: 'ઉત્પાદનનું નામ',
    selectProduct: 'ઉત્પાદન પસંદ કરો',
    available: 'ઉપલબ્ધ',
    quantity: 'જથ્થો',
    enterQuantity: 'જથ્થો દાખલ કરો',
    unit: 'એકમ',
    kilogram: 'કિલોગ્રામ (kg)',
    gram: 'ગ્રામ (g)',
    litre: 'લિટર',
    millilitre: 'મિલિલિટર (ml)',
    piece: 'નંગ',
    packet: 'પેકેટ',
    dozen: 'ડઝન',
    pricePerUnit: 'પ્રતિ એકમ કિંમત (₹)',
    enterPrice: 'કિંમત દાખલ કરો',
    totalSaleAmount: 'કુલ વેચાણની રકમ',
    recordSale: 'વેચાણ નોંધો',
    allSales: 'બધું વેચાણ',
    recentSalesRecords: 'તમારા તાજેતરના વેચાણના રેકોર્ડ',
    inventoryPageEyebrow: 'સ્ટોક મેનેજમેન્ટ',
    inventoryHeading: 'તમારા સ્ટોકનું સંચાલન કરો.',
    inventoryDescription: 'તમારા ઉત્પાદનો, સ્ટોક અને કિંમતો પર નજર રાખો.',
    lowStockAlert: 'ઓછા સ્ટોકની ચેતવણી',
    stockRunningLow: 'સ્ટોક ઘટી રહ્યો છે. કૃપા કરીને જલ્દીથી ફરી સ્ટોક ભરો!',
    totalStockValue: 'કુલ સ્ટોકનું મૂલ્ય',
    currentInventoryWorth: 'હાલના સ્ટોકનું મૂલ્ય',
    restockHistory: 'સ્ટોક ભર્યાનો ઇતિહાસ',
    records: 'રેકોર્ડ',
    noRestockHistory: 'સ્ટોક ભર્યાનો કોઈ ઇતિહાસ ઉપલબ્ધ નથી.',
    added: 'ઉમેર્યું',
    stockMovementHistory: 'સ્ટોકમાં ફેરફારનો ઇતિહાસ',
    noStockMovementHistory: 'સ્ટોકમાં ફેરફારનો કોઈ ઇતિહાસ ઉપલબ્ધ નથી.',
    sold: 'વેચાયું',
    restocked: 'સ્ટોક ભરાયો',
    topSellingProducts: 'સૌથી વધુ વેચાતી વસ્તુઓ',
    top5: 'ટોપ 5',
    noSalesData: 'હજુ સુધી વેચાણનો કોઈ ડેટા ઉપલબ્ધ નથી.',
    highestStockValue: 'સૌથી વધુ સ્ટોકનું મૂલ્ય',
    lowStockProducts: 'ઓછો સ્ટોક ધરાવતા ઉત્પાદનો',
    products: 'ઉત્પાદનો',
    allProductsSufficientStock: 'બધા ઉત્પાદનોમાં પૂરતો સ્ટોક છે.',
    totalStockMovements: 'સ્ટોકમાં કુલ ફેરફારો',
    totalMovements: 'કુલ ફેરફારો',
    salesAndRestockRecords: 'વેચાણ અને સ્ટોક ભર્યાના રેકોર્ડ',
    enterProductName: 'ઉત્પાદનનું નામ દાખલ કરો',
    editProduct: 'ઉત્પાદનમાં ફેરફાર કરો',
    addNewProduct: 'નવું ઉત્પાદન ઉમેરો',
    enterProductDetails: 'તમારા સ્ટોકમાં ઉત્પાદન ઉમેરવા માટે વિગતો દાખલ કરો.',
    updateProduct: 'ઉત્પાદન અપડેટ કરો',
    addProduct: 'ઉત્પાદન ઉમેરો',
    cancel: 'રદ કરો',
    allProducts: 'બધા ઉત્પાદનો',
    productsInInventory: 'તમારા સ્ટોકમાં રહેલા ઉત્પાદનો',
    searchProducts: 'ઉત્પાદનો શોધો...',
    all: 'બધા',
    inStock: 'સ્ટોકમાં ઉપલબ્ધ',
    exportInventory: 'સ્ટોકની યાદી એક્સપોર્ટ કરો',
    exportLowStock: 'ઓછા સ્ટોકની યાદી એક્સપોર્ટ કરો',
    noProductsFound: 'કોઈ ઉત્પાદન મળ્યું નથી.',
    stockValue: 'સ્ટોકનું મૂલ્ય',
    remaining: 'બાકી',
    per: 'દીઠ',
    edit: 'ફેરફાર કરો',
    delete: 'ડિલીટ કરો',
    restock: 'સ્ટોક भरो',
    addStockPrompt: 'કેટલો સ્ટોક ઉમેરવો છે?',
    productUpdatedSuccessfully: 'ઉત્પાદન સફળતાપૂર્વક અપડેટ થયું!',
    productAddedSuccessfully: 'ઉત્પાદન સફળતાપૂર્વક ઉમેરાયું!',
    confirmDeleteProduct: 'શું તમે ખરેખર આ ઉત્પાદન ડિલીટ કરવા માંગો છો?',
    productDeletedSuccessfully: 'ઉત્પાદન સફળતાપૂર્વક ડિલીટ થયું!',
    invalidRestockQuantity: 'કૃપા કરીને સ્ટોક ઉમેરવા માટે યોગ્ય જથ્થો દાખલ કરો.',
    restockProductNotFound: 'ઉત્પાદન મળ્યું નથી.',
    stockUpdatedSuccessfully: 'સ્ટોક સફળતાપૂર્વક અપડેટ થયો!',
    inventoryExportedSuccessfully: 'સ્ટોકની યાદી સફળતાપૂર્વક એક્સપોર્ટ થઈ!',
    noLowStockProductsFound: 'ઓછો સ્ટોક ધરાવતા કોઈ ઉત્પાદનો મળ્યા નથી.',
    lowStockReportExportedSuccessfully: 'ઓછા સ્ટોકનો અહેવાલ સફળતાપૂર્વક એક્સપોર્ટ થયો!',
    udhaarPageEyebrow: 'ઉધાર વ્યવસ્થાપન',
    udhaarHeading: 'ગ્રાહકોના ઉધારનું સંચાલન કરો.',
    udhaarDescription: 'ગ્રાહકોની બાકી રકમ અને બાકી ચૂકવણીનો હિસાબ રાખો.',
    addNewUdhaar: 'નવું ઉધાર ઉમેરો',
    udhaarFormDescription: 'ગ્રાહકની બાકી ચૂકવણીની નોંધ કરો.',
    udhaarAmount: 'ઉધારની રકમ (₹)',
    enterAmount: 'રકમ દાખલ કરો',
    addUdhaar: 'ઉધાર ઉમેરો',
    customerUdhaar: 'ગ્રાહકોનું ઉધાર',
    customerRecords: 'ગ્રાહકોના રેકોર્ડ',
    total: 'કુલ',
    paid: 'ચૂકવેલ',
    pending: 'બાકી',
    paymentPlaceholder: 'ચૂકવણી ₹',
    receivePayment: 'ચૂકવણી પ્રાપ્ત કરો',
    invalidPaymentAmount: 'કૃપા કરીને ચૂકવણીની યોગ્ય રકમ દાખલ કરો.',
    maximumPayment: 'મહત્તમ {amount} રૂપિયા જ પ્રાપ્ત કરી શકાય છે.',
    paymentReceived: '{name} પાસેથી {amount} રૂપિયાની ચૂકવણી સફળતાપૂર્વક પ્રાપ્ત થઈ.',
    udhaarAddedSuccessfully: 'ઉધાર સફળતાપૂર્વક ઉમેરાયું!',
    expensesPageEyebrow: 'ખર્ચ વ્યવસ્થાપન',
    expensesHeading: 'તમારી દુકાનના ખર્ચનું સંચાલન કરો.',
    expensesDescription: 'તમારી દુકાનના રોજિંદા ખર્ચનો હિસાબ રાખો.',
    recordNewExpense: 'નવો ખર્ચ નોંધો',
    expenseTitle: 'ખર્ચનું નામ',
    expenseTitlePlaceholder: 'જેમ કે વીજળીનું બિલ',
    category: 'શ્રેણી',
    other: 'અન્ય',
    rent: 'ભાડું',
    electricity: 'વીજળી',
    transport: 'પરિવહન',
    stockPurchase: 'સ્ટોકની ખરીદી',
    salary: 'પગાર',
    maintenance: 'જાળવણી',
    expenseAmount: 'રકમ (₹)',
    enterExpenseAmount: 'રકમ દાખલ કરો',
    expenseDescription: 'વિગત (વૈકલ્પિક)',
    expenseDescriptionPlaceholder: 'ખર્ચની વિગતો ઉમેરો',
    recordExpense: 'ખર્ચ નોંધો',
    expenseSummary: 'ખર્ચનો સારાંશ',
    expenseHistory: 'ખર્ચનો ઇતિહાસ',
    noExpensesRecorded: 'હજુ સુધી કોઈ ખર્ચ નોંધાયો નથી.',
    expenseRecordedSuccessfully: 'ખર્ચ સફળતાપૂર્વક નોંધાયો!',
    invalidExpenseDetails: 'કૃપા કરીને ખર્ચની સાચી વિગતો દાખલ કરો.',
    reportsHeading: 'વ્યવસાય અહેવાલો',
    reportsDescription: 'તમારી દુકાનના નાણાકીય પ્રદર્શનને સમજો.',
    recordedSales: 'નોંધાયેલ વેચાણ',
    recordedExpenses: 'નોંધાયેલ ખર્ચ',
    netProfit: 'ચોખ્ખો નફો',
    estimatedSalesMinusExpenses: 'અંદાજિત વેચાણમાંથી ખર્ચ બાદ કર્યા પછી',
    outstandingCustomerPayments: 'ગ્રાહકો પાસેથી લેવાની બાકી રકમ',
    totalTransactions: 'કુલ વ્યવહારો',
    recordedTransactions: 'નોંધાયેલ વ્યવહારો',
    filteredSales: 'ફિલ્ટર કરેલું વેચાણ',
    salesForSelectedDateFilter: 'પસંદ કરેલી તારીખ મુજબનું વેચાણ',
    weeklySales: 'સાપ્તાહિક વેચાણ',
    last7DaysFromSelectedDate: 'પસંદ કરેલી તારીખથી છેલ્લા 7 દિવસનું વેચાણ',
    monthlySales: 'માસિક વેચાણ',
    salesForSelectedMonth: 'પસંદ કરેલા મહિનાનું વેચાણ',
    salesTrend: 'વેચાણનો પ્રવાહ',
    last7Days: 'છેલ્લા 7 દિવસ',
    sevenDaysEndingYesterday: 'ગઈકાલે પૂર્ણ થયેલા છેલ્લા 7 દિવસ',
    sevenDaysEndingSelectedDate: 'પસંદ કરેલી તારીખે પૂર્ણ થતા 7 દિવસ',
    noSalesDataAvailable: 'હજુ સુધી વેચાણનો કોઈ ડેટા ઉપલબ્ધ નથી.',
    bestSalesDay: 'સૌથી વધુ વેચાણનો દિવસ',
    highestSalesInLast7Days: 'છેલ્લા 7 દિવસમાં સૌથી વધુ વેચાણ',
    expenseCategories: 'ખર્ચની શ્રેણીઓ',
    categoriesCount: 'શ્રેણીઓ',
    noExpenseDataAvailable: 'હજુ સુધી ખર્ચનો કોઈ ડેટા ઉપલબ્ધ નથી.',
    highestExpense: 'સૌથી વધુ ખર્ચ',
    topCustomers: 'ટોચના ગ્રાહકો',
    noCustomerSalesDataAvailable: 'હજુ સુધી ગ્રાહકોના વેચાણનો કોઈ ડેટા ઉપલબ્ધ નથી.',
    totalPurchases: 'કુલ ખરીદી',
    udhaarLeaderboard: 'ઉધારની યાદી',
    noPendingUdhaarAvailable: 'હાલમાં કોઈ બાકી ઉધાર નથી.',
    paymentRecovery: 'ચુકવણી વસૂલાત',
    totalRecovered: 'કુલ વસૂલાત',
    smartBusinessInsights: 'સ્માર્ટ વ્યવસાયિક જાણકારી',
    insightsCount: 'જાણકારીઓ',
    noBusinessInsightsAvailable: 'હાલમાં વ્યવસાય સંબંધિત કોઈ જાણકારી ઉપલબ્ધ નથી.',
    mon: 'સોમવાર',
    tue: 'મંગળવાર',
    wed: 'બુધવાર',
    thu: 'ગુરુવાર',
    fri: 'શુક્રવાર',
    sat: 'શનિવાર',
    sun: 'રવિવાર',
    restockAlert: 'સ્ટોક ફરી ભરવાની ચેતવણી',
    restockAlertMessage: '{count} ઉત્પાદનોનો સ્ટોક ઓછો છે. કૃપા કરીને ફરીથી સ્ટોક ભરો.',
    udhaarAlert: 'ઉધારની ચેતવણી',
    salesInsight: 'વેચાણની માહિતી',
    salesInsightMessage: 'છેલ્લા 7 દિવસમાં {day} તમારો સૌથી વધુ વેચાણનો દિવસ હતો.',
    expenseInsight: 'ખર્ચની માહિતી',
    expenseInsightMessage: 'તમારો સૌથી વધુ ખર્ચ {name} (₹{amount}) છે.',
    udhaarAlertMessage: '{name}નું ₹{amount} ઉધાર બાકી છે.',
  },
  pa: {
    dashboard: 'ਡੈਸ਼ਬੋਰਡ',
    sales: 'ਵਿਕਰੀ',
    inventory: 'ਸਟਾਕ',
    today: 'ਅੱਜ',
    yesterday: 'ਕੱਲ੍ਹ',
    allTime: 'ਹਰ ਸਮੇਂ',
    udhaar: 'ਉਧਾਰ',
    expenses: 'ਖਰਚੇ',
    reports: 'ਰਿਪੋਰਟਾਂ',
    welcome: 'ਅੱਜ ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਵਿੱਚ ਕੀ ਹੋ ਰਿਹਾ ਹੈ।',
    eyebrow: 'ਤੁਹਾਡਾ ਕਾਰੋਬਾਰ ਇੱਕ ਨਜ਼ਰ ਵਿੱਚ',
    description: 'ਆਪਣੀ ਦੁਕਾਨ ਆਸਾਨੀ ਨਾਲ ਚਲਾਓ। ਬੱਸ ਬੋਲੋ, ਹਿਸਾਬ ਅਸੀਂ ਸੰਭਾਲਾਂਗੇ।',
    totalSales: 'ਕੁੱਲ ਵਿਕਰੀ',
    totalExpenses: 'ਕੁੱਲ ਖਰਚੇ',
    totalOrders: 'ਕੁੱਲ ਆਰਡਰ',
    pendingUdhaar: 'ਬਕਾਇਆ ਉਧਾਰ',
    lowStock: 'ਘੱਟ ਸਟਾਕ ਵਾਲੀਆਂ ਚੀਜ਼ਾਂ',
    salesPageEyebrow: 'ਵਿਕਰੀ ਪ੍ਰਬੰਧਨ',
    salesHeading: 'ਆਪਣੀ ਵਿਕਰੀ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ।',
    salesDescription: 'ਨਵੀਂ ਵਿਕਰੀ ਦਰਜ ਕਰੋ ਅਤੇ ਆਪਣੇ ਕਾਰੋਬਾਰ ਦੇ ਲੈਣ-ਦੇਣ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ।',
    recordNewSale: 'ਨਵੀਂ ਵਿਕਰੀ ਦਰਜ ਕਰੋ',
    saleFormDescription: 'ਹੇਠਾਂ ਆਪਣੀ ਵਿਕਰੀ ਦੇ ਵੇਰਵੇ ਦਰਜ ਕਰੋ।',
    customerName: 'ਗਾਹਕ ਦਾ ਨਾਮ',
    customerPlaceholder: 'ਗਾਹਕ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ',
    productName: 'ਉਤਪਾਦ ਦਾ ਨਾਮ',
    selectProduct: 'ਉਤਪਾਦ ਚੁਣੋ',
    available: 'ਉਪਲਬਧ',
    quantity: 'ਮਾਤਰਾ',
    enterQuantity: 'ਮਾਤਰਾ ਦਰਜ ਕਰੋ',
    unit: 'ਇਕਾਈ',
    kilogram: 'ਕਿਲੋਗ੍ਰਾਮ (kg)',
    gram: 'ਗ੍ਰਾਮ (g)',
    litre: 'ਲੀਟਰ',
    millilitre: 'ਮਿਲੀਲੀਟਰ (ml)',
    piece: 'ਨਗ',
    packet: 'ਪੈਕੇਟ',
    dozen: 'ਦਰਜਨ',
    pricePerUnit: 'ਪ੍ਰਤੀ ਇਕਾਈ ਕੀਮਤ (₹)',
    enterPrice: 'ਕੀਮਤ ਦਰਜ ਕਰੋ',
    totalSaleAmount: 'ਕੁੱਲ ਵਿਕਰੀ ਰਕਮ',
    recordSale: 'ਵਿਕਰੀ ਦਰਜ ਕਰੋ',
    allSales: 'ਸਾਰੀ ਵਿਕਰੀ',
    recentSalesRecords: 'ਤੁਹਾਡੀ ਹਾਲੀਆ ਵਿਕਰੀ ਦਾ ਰਿਕਾਰਡ',
    inventoryPageEyebrow: 'ਸਟਾਕ ਪ੍ਰਬੰਧਨ',
    inventoryHeading: 'ਆਪਣੇ ਸਟਾਕ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ।',
    inventoryDescription: 'ਆਪਣੇ ਉਤਪਾਦਾਂ, ਸਟਾਕ ਅਤੇ ਕੀਮਤਾਂ ਦਾ ਧਿਆਨ ਰੱਖੋ।',
    lowStockAlert: 'ਘੱਟ ਸਟਾਕ ਦੀ ਚੇਤਾਵਨੀ',
    stockRunningLow: 'ਸਟਾਕ ਘੱਟ ਹੋ ਰਿਹਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਜਲਦੀ ਸਟਾਕ ਦੁਬਾਰਾ ਭਰੋ!',
    totalStockValue: 'ਕੁੱਲ ਸਟਾਕ ਦੀ ਕੀਮਤ',
    currentInventoryWorth: 'ਮੌਜੂਦਾ ਸਟਾਕ ਦੀ ਕੀਮਤ',
    restockHistory: 'ਸਟਾਕ ਦੁਬਾਰਾ ਭਰਨ ਦਾ ਇਤਿਹਾਸ',
    records: 'ਰਿਕਾਰਡ',
    noRestockHistory: 'ਸਟਾਕ ਦੁਬਾਰਾ ਭਰਨ ਦਾ ਕੋਈ ਇਤਿਹਾਸ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    added: 'ਜੋੜਿਆ ਗਿਆ',
    stockMovementHistory: 'ਸਟਾਕ ਵਿੱਚ ਤਬਦੀਲੀਆਂ ਦਾ ਇਤਿਹਾਸ',
    noStockMovementHistory: 'ਸਟਾਕ ਵਿੱਚ ਤਬਦੀਲੀਆਂ ਦਾ ਕੋਈ ਇਤਿਹਾਸ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    sold: 'ਵੇਚਿਆ ਗਿਆ',
    restocked: 'ਸਟਾਕ ਦੁਬਾਰਾ ਭਰਿਆ ਗਿਆ',
    topSellingProducts: 'ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਣ ਵਾਲੇ ਉਤਪਾਦ',
    top5: 'ਚੋਟੀ ਦੇ 5',
    noSalesData: 'ਹਾਲੇ ਤੱਕ ਵਿਕਰੀ ਦਾ ਕੋਈ ਡਾਟਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    highestStockValue: 'ਸਭ ਤੋਂ ਵੱਧ ਸਟਾਕ ਦੀ ਕੀਮਤ',
    lowStockProducts: 'ਘੱਟ ਸਟਾਕ ਵਾਲੇ ਉਤਪਾਦ',
    products: 'ਉਤਪਾਦ',
    allProductsSufficientStock: 'ਸਾਰੇ ਉਤਪਾਦਾਂ ਦਾ ਸਟਾਕ ਕਾਫ਼ੀ ਹੈ।',
    totalStockMovements: 'ਸਟਾਕ ਵਿੱਚ ਕੁੱਲ ਤਬਦੀਲੀਆਂ',
    totalMovements: 'ਕੁੱਲ ਤਬਦੀਲੀਆਂ',
    salesAndRestockRecords: 'ਵਿਕਰੀ ਅਤੇ ਸਟਾਕ ਦੁਬਾਰਾ ਭਰਨ ਦੇ ਰਿਕਾਰਡ',
    enterProductName: 'ਉਤਪਾਦ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ',
    editProduct: 'ਉਤਪਾਦ ਵਿੱਚ ਸੋਧ ਕਰੋ',
    addNewProduct: 'ਨਵਾਂ ਉਤਪਾਦ ਸ਼ਾਮਲ ਕਰੋ',
    enterProductDetails: 'ਆਪਣੇ ਸਟਾਕ ਵਿੱਚ ਉਤਪਾਦ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਵੇਰਵੇ ਦਰਜ ਕਰੋ।',
    updateProduct: 'ਉਤਪਾਦ ਅੱਪਡੇਟ ਕਰੋ',
    addProduct: 'ਉਤਪਾਦ ਸ਼ਾਮਲ ਕਰੋ',
    cancel: 'ਰੱਦ ਕਰੋ',
    allProducts: 'ਸਾਰੇ ਉਤਪਾਦ',
    productsInInventory: 'ਤੁਹਾਡੇ ਸਟਾਕ ਵਿੱਚ ਉਤਪਾਦ',
    searchProducts: 'ਉਤਪਾਦ ਖੋਜੋ...',
    all: 'ਸਾਰੇ',
    inStock: 'ਸਟਾਕ ਵਿੱਚ ਉਪਲਬਧ',
    exportInventory: 'ਸਟਾਕ ਦੀ ਸੂਚੀ ਐਕਸਪੋਰਟ ਕਰੋ',
    exportLowStock: 'ਘੱਟ ਸਟਾਕ ਦੀ ਸੂਚੀ ਐਕਸਪੋਰਟ ਕਰੋ',
    noProductsFound: 'ਕੋਈ ਉਤਪਾਦ ਨਹੀਂ ਮਿਲਿਆ।',
    stockValue: 'ਸਟਾਕ ਦੀ ਕੀਮਤ',
    remaining: 'ਬਾਕੀ',
    per: 'ਪ੍ਰਤੀ',
    edit: 'ਸੋਧੋ',
    delete: 'ਮਿਟਾਓ',
    restock: 'ਸਟਾਕ ਭਰੋ',
    addStockPrompt: 'ਕਿੰਨਾ ਸਟਾਕ ਜੋੜਨਾ ਚਾਹੁੰਦੇ ਹੋ?',
    productUpdatedSuccessfully: 'ਉਤਪਾਦ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਿਆ!',
    productAddedSuccessfully: 'ਉਤਪਾਦ ਸਫਲਤਾਪੂਰਵਕ ਸ਼ਾਮਲ ਹੋ ਗਿਆ!',
    confirmDeleteProduct: 'ਕੀ ਤੁਸੀਂ ਯਕੀਨੀ ਤੌਰ ਤੇ ਇਸ ਉਤਪਾਦ ਨੂੰ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
    productDeletedSuccessfully: 'ਉਤਪਾਦ ਸਫਲਤਾਪੂਰਵਕ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ!',
    invalidRestockQuantity: 'ਕਿਰਪਾ ਕਰਕੇ ਸਟਾਕ ਭਰਨ ਲਈ ਸਹੀ ਮਾਤਰਾ ਦਰਜ ਕਰੋ।',
    restockProductNotFound: 'ਉਤਪਾਦ ਨਹੀਂ ਮਿਲਿਆ।',
    stockUpdatedSuccessfully: 'ਸਟਾਕ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਿਆ!',
    inventoryExportedSuccessfully: 'ਸਟਾਕ ਦੀ ਸੂਚੀ ਸਫਲਤਾਪੂਰਵਕ ਐਕਸਪੋਰਟ ਹੋ ਗਈ!',
    noLowStockProductsFound: 'ਘੱਟ ਸਟਾਕ ਵਾਲਾ ਕੋਈ ਉਤਪਾਦ ਨਹੀਂ ਮਿਲਿਆ।',
    lowStockReportExportedSuccessfully: 'ਘੱਟ ਸਟਾਕ ਦੀ ਰਿਪੋਰਟ ਸਫਲਤਾਪੂਰਵਕ ਐਕਸਪੋਰਟ ਹੋ ਗਈ!',
    udhaarPageEyebrow: 'ਉਧਾਰ ਪ੍ਰਬੰਧਨ',
    udhaarHeading: 'ਗਾਹਕਾਂ ਦੇ ਉਧਾਰ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ।',
    udhaarDescription: 'ਗਾਹਕਾਂ ਦੀ ਬਕਾਇਆ ਰਕਮ ਅਤੇ ਬਾਕੀ ਭੁਗਤਾਨਾਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ।',
    addNewUdhaar: 'ਨਵਾਂ ਉਧਾਰ ਜੋੜੋ',
    udhaarFormDescription: 'ਗਾਹਕ ਦੇ ਬਕਾਇਆ ਭੁਗਤਾਨ ਦੀ ਜਾਣਕਾਰੀ ਦਰਜ ਕਰੋ।',
    udhaarAmount: 'ਉਧਾਰ ਦੀ ਰਕਮ (₹)',
    enterAmount: 'ਰਕਮ ਦਰਜ ਕਰੋ',
    addUdhaar: 'ਉਧਾਰ ਜੋੜੋ',
    customerUdhaar: 'ਗਾਹਕਾਂ ਦਾ ਉਧਾਰ',
    customerRecords: 'ਗਾਹਕਾਂ ਦੇ ਰਿਕਾਰਡ',
    total: 'ਕੁੱਲ',
    paid: 'ਜਮ੍ਹਾਂ',
    pending: 'ਬਕਾਇਆ',
    paymentPlaceholder: 'ਭੁਗਤਾਨ ₹',
    receivePayment: 'ਭੁਗਤਾਨ ਪ੍ਰਾਪਤ ਕਰੋ',
    invalidPaymentAmount: 'ਕਿਰਪਾ ਕਰਕੇ ਭੁਗਤਾਨ ਦੀ ਸਹੀ ਰਕਮ ਦਰਜ ਕਰੋ।',
    maximumPayment: 'ਵੱਧ ਤੋਂ ਵੱਧ {amount} ਰੁਪਏ ਹੀ ਪ੍ਰਾਪਤ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ।',
    paymentReceived: '{name} ਤੋਂ {amount} ਰੁਪਏ ਦਾ ਭੁਗਤਾਨ ਸਫਲਤਾਪੂਰਵਕ ਪ੍ਰਾਪਤ ਹੋ ਗਿਆ।',
    udhaarAddedSuccessfully: 'ਉਧਾਰ ਸਫਲਤਾਪੂਰਵਕ ਜੋੜਿਆ ਗਿਆ!',
    expensesPageEyebrow: 'ਖਰਚਾ ਪ੍ਰਬੰਧਨ',
    expensesHeading: 'ਆਪਣੀ ਦੁਕਾਨ ਦੇ ਖਰਚਿਆਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ।',
    expensesDescription: 'ਆਪਣੀ ਦੁਕਾਨ ਦੇ ਰੋਜ਼ਾਨਾ ਖਰਚਿਆਂ ਦਾ ਹਿਸਾਬ ਰੱਖੋ।',
    recordNewExpense: 'ਨਵਾਂ ਖਰਚਾ ਦਰਜ ਕਰੋ',
    expenseTitle: 'ਖਰਚੇ ਦਾ ਨਾਮ',
    expenseTitlePlaceholder: 'ਜਿਵੇਂ ਬਿਜਲੀ ਦਾ ਬਿੱਲ',
    category: 'ਸ਼੍ਰੇਣੀ',
    other: 'ਹੋਰ',
    rent: 'ਕਿਰਾਇਆ',
    electricity: 'ਬਿਜਲੀ',
    transport: 'ਆਵਾਜਾਈ',
    stockPurchase: 'ਸਟਾਕ ਦੀ ਖਰੀਦ',
    salary: 'ਤਨਖਾਹ',
    maintenance: 'ਰੱਖ-ਰਖਾਅ',
    expenseAmount: 'ਰਕਮ (₹)',
    enterExpenseAmount: 'ਰਕਮ ਦਰਜ ਕਰੋ',
    expenseDescription: 'ਵੇਰਵਾ (ਵਿਕਲਪਿਕ)',
    expenseDescriptionPlaceholder: 'ਖਰਚੇ ਦਾ ਵੇਰਵਾ ਸ਼ਾਮਲ ਕਰੋ',
    recordExpense: 'ਖਰਚਾ ਦਰਜ ਕਰੋ',
    expenseSummary: 'ਖਰਚੇ ਦਾ ਸਾਰ',
    expenseHistory: 'ਖਰਚੇ ਦਾ ਇਤਿਹਾਸ',
    noExpensesRecorded: 'ਹਾਲੇ ਤੱਕ ਕੋਈ ਖਰਚਾ ਦਰਜ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।',
    expenseRecordedSuccessfully: 'ਖਰਚਾ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਕੀਤਾ ਗਿਆ!',
    invalidExpenseDetails: 'ਕਿਰਪਾ ਕਰਕੇ ਖਰਚੇ ਦੀ ਸਹੀ ਜਾਣਕਾਰੀ ਦਰਜ ਕਰੋ।',
    reportsHeading: 'ਕਾਰੋਬਾਰੀ ਰਿਪੋਰਟਾਂ',
    reportsDescription: 'ਆਪਣੀ ਦੁਕਾਨ ਦੀ ਵਿੱਤੀ ਕਾਰਗੁਜ਼ਾਰੀ ਨੂੰ ਸਮਝੋ।',
    recordedSales: 'ਦਰਜ ਕੀਤੀ ਵਿਕਰੀ',
    recordedExpenses: 'ਦਰਜ ਕੀਤੇ ਖਰਚੇ',
    netProfit: 'ਸ਼ੁੱਧ ਲਾਭ',
    estimatedSalesMinusExpenses: 'ਅਨੁਮਾਨਿਤ ਵਿਕਰੀ ਵਿੱਚੋਂ ਖਰਚੇ ਘਟਾਉਣ ਤੋਂ ਬਾਅਦ',
    outstandingCustomerPayments: 'ਗਾਹਕਾਂ ਵੱਲੋਂ ਬਕਾਇਆ ਭੁਗਤਾਨ',
    totalTransactions: 'ਕੁੱਲ ਲੈਣ-ਦੇਣ',
    recordedTransactions: 'ਦਰਜ ਕੀਤੇ ਲੈਣ-ਦੇਣ',
    filteredSales: 'ਫਿਲਟਰ ਕੀਤੀ ਵਿਕਰੀ',
    salesForSelectedDateFilter: 'ਚੁਣੀ ਗਈ ਮਿਤੀ ਅਨੁਸਾਰ ਵਿਕਰੀ',
    weeklySales: 'ਹਫ਼ਤਾਵਾਰੀ ਵਿਕਰੀ',
    last7DaysFromSelectedDate: 'ਚੁਣੀ ਗਈ ਮਿਤੀ ਤੋਂ ਪਿਛਲੇ 7 ਦਿਨਾਂ ਦੀ ਵਿਕਰੀ',
    monthlySales: 'ਮਹੀਨਾਵਾਰ ਵਿਕਰੀ',
    salesForSelectedMonth: 'ਚੁਣੇ ਗਏ ਮਹੀਨੇ ਦੀ ਵਿਕਰੀ',
    salesTrend: 'ਵਿਕਰੀ ਦਾ ਰੁਝਾਨ',
    last7Days: 'ਪਿਛਲੇ 7 ਦਿਨ',
    sevenDaysEndingYesterday: 'ਕੱਲ੍ਹ ਖ਼ਤਮ ਹੋਏ ਪਿਛਲੇ 7 ਦਿਨ',
    sevenDaysEndingSelectedDate: 'ਚੁਣੀ ਗਈ ਮਿਤੀ ਨੂੰ ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ 7 ਦਿਨ',
    noSalesDataAvailable: 'ਹਾਲੇ ਤੱਕ ਵਿਕਰੀ ਦਾ ਕੋਈ ਡਾਟਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    bestSalesDay: 'ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਰੀ ਵਾਲਾ ਦਿਨ',
    highestSalesInLast7Days: 'ਪਿਛਲੇ 7 ਦਿਨਾਂ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਰੀ',
    expenseCategories: 'ਖਰਚਿਆਂ ਦੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
    categoriesCount: 'ਸ਼੍ਰੇਣੀਆਂ',
    noExpenseDataAvailable: 'ਹਾਲੇ ਤੱਕ ਖਰਚਿਆਂ ਦਾ ਕੋਈ ਡਾਟਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    highestExpense: 'ਸਭ ਤੋਂ ਵੱਡਾ ਖਰਚਾ',
    topCustomers: 'ਚੋਟੀ ਦੇ ਗਾਹਕ',
    noCustomerSalesDataAvailable: 'ਹਾਲੇ ਤੱਕ ਗਾਹਕਾਂ ਦੀ ਵਿਕਰੀ ਦਾ ਕੋਈ ਡਾਟਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    totalPurchases: 'ਕੁੱਲ ਖਰੀਦਦਾਰੀ',
    udhaarLeaderboard: 'ਉਧਾਰ ਦੀ ਸੂਚੀ',
    noPendingUdhaarAvailable: 'ਫਿਲਹਾਲ ਕੋਈ ਬਕਾਇਆ ਉਧਾਰ ਨਹੀਂ ਹੈ।',
    paymentRecovery: 'ਭੁਗਤਾਨ ਦੀ ਵਸੂਲੀ',
    totalRecovered: 'ਕੁੱਲ ਵਸੂਲੀ',
    smartBusinessInsights: 'ਸਮਾਰਟ ਕਾਰੋਬਾਰੀ ਜਾਣਕਾਰੀਆਂ',
    insightsCount: 'ਜਾਣਕਾਰੀਆਂ',
    noBusinessInsightsAvailable: 'ਫਿਲਹਾਲ ਕੋਈ ਕਾਰੋਬਾਰੀ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    mon: 'ਸੋਮਵਾਰ',
    tue: 'ਮੰਗਲਵਾਰ',
    wed: 'ਬੁੱਧਵਾਰ',
    thu: 'ਵੀਰਵਾਰ',
    fri: 'ਸ਼ੁੱਕਰਵਾਰ',
    sat: 'ਸ਼ਨੀਵਾਰ',
    sun: 'ਐਤਵਾਰ',
    restockAlert: 'ਸਟਾਕ ਦੁਬਾਰਾ ਭਰਨ ਦੀ ਚੇਤਾਵਨੀ',
    restockAlertMessage: '{count} ਉਤਪਾਦਾਂ ਦਾ ਸਟਾਕ ਘੱਟ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਮੁੜ ਸਟਾਕ ਭਰੋ।',
    udhaarAlert: 'ਉਧਾਰ ਦੀ ਚੇਤਾਵਨੀ',
    salesInsight: 'ਵਿਕਰੀ ਦੀ ਜਾਣਕਾਰੀ',
    salesInsightMessage: 'ਪਿਛਲੇ 7 ਦਿਨਾਂ ਵਿੱਚ {day} ਤੁਹਾਡਾ ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਰੀ ਵਾਲਾ ਦਿਨ ਸੀ।',
    expenseInsight: 'ਖਰਚੇ ਦੀ ਜਾਣਕਾਰੀ',
    expenseInsightMessage: 'ਤੁਹਾਡਾ ਸਭ ਤੋਂ ਵੱਧ ਖਰਚਾ {name} (₹{amount}) ਹੈ।',
    udhaarAlertMessage: '{name} ਦਾ ₹{amount} ਉਧਾਰ ਬਾਕੀ ਹੈ।',
  },
  kn: {
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    sales: 'ಮಾರಾಟ',
    inventory: 'ದಾಸ್ತಾನು',
    today: 'ಇಂದು',
    yesterday: 'ನಿನ್ನೆ',
    allTime: 'ಎಲ್ಲಾ ಸಮಯ',
    udhaar: 'ಸಾಲ',
    expenses: 'ವೆಚ್ಚಗಳು',
    reports: 'ವರದಿಗಳು',
    welcome: 'ಇಂದು ನಿಮ್ಮ ವ್ಯಾಪಾರದಲ್ಲಿ ಏನು ನಡೆಯುತ್ತಿದೆ.',
    eyebrow: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಒಂದೇ ನೋಟದಲ್ಲಿ',
    description: 'ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಿ. ಮಾತನಾಡಿ, ಲೆಕ್ಕಾಚಾರವನ್ನು ನಾವು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ.',
    totalSales: 'ಒಟ್ಟು ಮಾರಾಟ',
    totalExpenses: 'ಒಟ್ಟು ವೆಚ್ಚಗಳು',
    totalOrders: 'ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು',
    pendingUdhaar: 'ಬಾಕಿ ಸಾಲ',
    lowStock: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಇರುವ ವಸ್ತುಗಳು',
    salesPageEyebrow: 'ಮಾರಾಟ ನಿರ್ವಹಣೆ',
    salesHeading: 'ನಿಮ್ಮ ಮಾರಾಟವನ್ನು ನಿರ್ವಹಿಸಿ.',
    salesDescription: 'ಹೊಸ ಮಾರಾಟವನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಹಿವಾಟುಗಳನ್ನು ಗಮನಿಸಿ.',
    recordNewSale: 'ಹೊಸ ಮಾರಾಟವನ್ನು ದಾಖಲಿಸಿ',
    saleFormDescription: 'ನಿಮ್ಮ ಮಾರಾಟದ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನಮೂದಿಸಿ.',
    customerName: 'ಗ್ರಾಹಕರ ಹೆಸರು',
    customerPlaceholder: 'ಗ್ರಾಹಕರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    productName: 'ಉತ್ಪನ್ನದ ಹೆಸರು',
    selectProduct: 'ಉತ್ಪನ್ನವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    available: 'ಲಭ್ಯವಿದೆ',
    quantity: 'ಪ್ರಮಾಣ',
    enterQuantity: 'ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ',
    unit: 'ಘಟಕ',
    kilogram: 'ಕಿಲೋಗ್ರಾಂ (kg)',
    gram: 'ಗ್ರಾಂ (g)',
    litre: 'ಲೀಟರ್',
    millilitre: 'ಮಿಲಿಲೀಟರ್ (ml)',
    piece: 'ತುಂಡು',
    packet: 'ಪ್ಯಾಕೆಟ್',
    dozen: 'ಡಜನ್',
    pricePerUnit: 'ಪ್ರತಿ ಘಟಕದ ಬೆಲೆ (₹)',
    enterPrice: 'ಬೆಲೆಯನ್ನು ನಮೂದಿಸಿ',
    totalSaleAmount: 'ಒಟ್ಟು ಮಾರಾಟದ ಮೊತ್ತ',
    recordSale: 'ಮಾರಾಟವನ್ನು ದಾಖಲಿಸಿ',
    allSales: 'ಎಲ್ಲಾ ಮಾರಾಟಗಳು',
    recentSalesRecords: 'ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಮಾರಾಟದ ದಾಖಲೆಗಳು',
    inventoryPageEyebrow: 'ದಾಸ್ತಾನು ನಿರ್ವಹಣೆ',
    inventoryHeading: 'ನಿಮ್ಮ ದಾಸ್ತಾನನ್ನು ನಿರ್ವಹಿಸಿ.',
    inventoryDescription: 'ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳು, ದಾಸ್ತಾನು ಮತ್ತು ಬೆಲೆಗಳನ್ನು ಗಮನದಲ್ಲಿಡಿ.',
    lowStockAlert: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆ',
    stockRunningLow: 'ದಾಸ್ತಾನು ಕಡಿಮೆಯಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಶೀಘ್ರದಲ್ಲೇ ಮತ್ತೆ ದಾಸ್ತಾನು ಸೇರಿಸಿ!',
    totalStockValue: 'ಒಟ್ಟು ದಾಸ್ತಾನು ಮೌಲ್ಯ',
    currentInventoryWorth: 'ಪ್ರಸ್ತುತ ದಾಸ್ತಾನಿನ ಮೌಲ್ಯ',
    restockHistory: 'ದಾಸ್ತಾನು ಮರುಪೂರಣದ ಇತಿಹಾಸ',
    records: 'ದಾಖಲೆಗಳು',
    noRestockHistory: 'ದಾಸ್ತಾನು ಮರುಪೂರಣದ ಇತಿಹಾಸ ಲಭ್ಯವಿಲ್ಲ.',
    added: 'ಸೇರಿಸಲಾಗಿದೆ',
    stockMovementHistory: 'ದಾಸ್ತಾನು ಬದಲಾವಣೆಗಳ ಇತಿಹಾಸ',
    noStockMovementHistory: 'ದಾಸ್ತಾನು ಬದಲಾವಣೆಗಳ ಇತಿಹಾಸ ಲಭ್ಯವಿಲ್ಲ.',
    sold: 'ಮಾರಾಟವಾಗಿದೆ',
    restocked: 'ದಾಸ್ತಾನು ಮರುಪೂರಣವಾಗಿದೆ',
    topSellingProducts: 'ಹೆಚ್ಚು ಮಾರಾಟವಾಗುವ ಉತ್ಪನ್ನಗಳು',
    top5: 'ಟಾಪ್ 5',
    noSalesData: 'ಇನ್ನೂ ಯಾವುದೇ ಮಾರಾಟದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.',
    highestStockValue: 'ಅತ್ಯಧಿಕ ದಾಸ್ತಾನು ಮೌಲ್ಯ',
    lowStockProducts: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಇರುವ ಉತ್ಪನ್ನಗಳು',
    products: 'ಉತ್ಪನ್ನಗಳು',
    allProductsSufficientStock: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳಲ್ಲಿ ಸಾಕಷ್ಟು ದಾಸ್ತಾನು ಇದೆ.',
    totalStockMovements: 'ಒಟ್ಟು ದಾಸ್ತಾನು ಬದಲಾವಣೆಗಳು',
    totalMovements: 'ಒಟ್ಟು ಬದಲಾವಣೆಗಳು',
    salesAndRestockRecords: 'ಮಾರಾಟ ಮತ್ತು ದಾಸ್ತಾನು ಮರುಪೂರಣದ ದಾಖಲೆಗಳು',
    enterProductName: 'ಉತ್ಪನ್ನದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    editProduct: 'ಉತ್ಪನ್ನವನ್ನು ಸಂಪಾದಿಸಿ',
    addNewProduct: 'ಹೊಸ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ',
    enterProductDetails: 'ನಿಮ್ಮ ದಾಸ್ತಾನಿಗೆ ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಲು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    updateProduct: 'ಉತ್ಪನ್ನವನ್ನು ನವೀಕರಿಸಿ',
    addProduct: 'ಉತ್ಪನ್ನವನ್ನು ಸೇರಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    allProducts: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು',
    productsInInventory: 'ನಿಮ್ಮ ದಾಸ್ತಾನಿನಲ್ಲಿರುವ ಉತ್ಪನ್ನಗಳು',
    searchProducts: 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...',
    all: 'ಎಲ್ಲಾ',
    inStock: 'ದಾಸ್ತಾನಿನಲ್ಲಿ ಲಭ್ಯವಿದೆ',
    exportInventory: 'ದಾಸ್ತಾನು ಪಟ್ಟಿಯನ್ನು ರಫ್ತು ಮಾಡಿ',
    exportLowStock: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಪಟ್ಟಿಯನ್ನು ರಫ್ತು ಮಾಡಿ',
    noProductsFound: 'ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    stockValue: 'ದಾಸ್ತಾನು ಮೌಲ್ಯ',
    remaining: 'ಉಳಿದಿದೆ',
    per: 'ಪ್ರತಿ',
    edit: 'ಸಂಪಾದಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    restock: 'ದಾಸ್ತಾನು ಸೇರಿಸಿ',
    addStockPrompt: 'ಎಷ್ಟು ದಾಸ್ತಾನು ಸೇರಿಸಲು ಬಯಸುತ್ತೀರಿ?',
    productUpdatedSuccessfully: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!',
    productAddedSuccessfully: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!',
    confirmDeleteProduct: 'ಈ ಉತ್ಪನ್ನವನ್ನು ಖಚಿತವಾಗಿ ಅಳಿಸಲು ಬಯಸುವಿರಾ?',
    productDeletedSuccessfully: 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ!',
    invalidRestockQuantity: 'ದಯವಿಟ್ಟು ದಾಸ್ತಾನು ಸೇರಿಸಲು ಸರಿಯಾದ ಪ್ರಮಾಣವನ್ನು ನಮೂದಿಸಿ.',
    restockProductNotFound: 'ಉತ್ಪನ್ನ ಕಂಡುಬಂದಿಲ್ಲ.',
    stockUpdatedSuccessfully: 'ದಾಸ್ತಾನನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!',
    inventoryExportedSuccessfully: 'ದಾಸ್ತಾನು ಪಟ್ಟಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ರಫ್ತು ಮಾಡಲಾಗಿದೆ!',
    noLowStockProductsFound: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಇರುವ ಯಾವುದೇ ಉತ್ಪನ್ನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    lowStockReportExportedSuccessfully: 'ಕಡಿಮೆ ದಾಸ್ತಾನು ವರದಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ರಫ್ತು ಮಾಡಲಾಗಿದೆ!',
    udhaarPageEyebrow: 'ಸಾಲ ನಿರ್ವಹಣೆ',
    udhaarHeading: 'ಗ್ರಾಹಕರ ಸಾಲವನ್ನು ನಿರ್ವಹಿಸಿ.',
    udhaarDescription: 'ಗ್ರಾಹಕರ ಬಾಕಿ ಮೊತ್ತ ಮತ್ತು ಬಾಕಿ ಪಾವತಿಗಳನ್ನು ಗಮನದಲ್ಲಿಡಿ.',
    addNewUdhaar: 'ಹೊಸ ಸಾಲವನ್ನು ಸೇರಿಸಿ',
    udhaarFormDescription: 'ಗ್ರಾಹಕರ ಬಾಕಿ ಪಾವತಿಯ ವಿವರವನ್ನು ದಾಖಲಿಸಿ.',
    udhaarAmount: 'ಸಾಲದ ಮೊತ್ತ (₹)',
    enterAmount: 'ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ',
    addUdhaar: 'ಸಾಲವನ್ನು ಸೇರಿಸಿ',
    customerUdhaar: 'ಗ್ರಾಹಕರ ಸಾಲ',
    customerRecords: 'ಗ್ರಾಹಕರ ದಾಖಲೆಗಳು',
    total: 'ಒಟ್ಟು',
    paid: 'ಪಾವತಿಸಿದ ಮೊತ್ತ',
    pending: 'ಬಾಕಿ',
    paymentPlaceholder: 'ಪಾವತಿ ₹',
    receivePayment: 'ಪಾವತಿಯನ್ನು ಸ್ವೀಕರಿಸಿ',
    invalidPaymentAmount: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಪಾವತಿ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.',
    maximumPayment: 'ಗರಿಷ್ಠ {amount} ರೂಪಾಯಿಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸಬಹುದು.',
    paymentReceived: '{name} ಅವರಿಂದ {amount} ರೂಪಾಯಿ ಪಾವತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    udhaarAddedSuccessfully: 'ಸಾಲವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!',
    expensesPageEyebrow: 'ವೆಚ್ಚ ನಿರ್ವಹಣೆ',
    expensesHeading: 'ನಿಮ್ಮ ಅಂಗಡಿಯ ವೆಚ್ಚಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    expensesDescription: 'ನಿಮ್ಮ ಅಂಗಡಿಯ ದೈನಂದಿನ ವೆಚ್ಚಗಳನ್ನು ಗಮನದಲ್ಲಿಡಿ.',
    recordNewExpense: 'ಹೊಸ ವೆಚ್ಚವನ್ನು ದಾಖಲಿಸಿ',
    expenseTitle: 'ವೆಚ್ಚದ ಹೆಸರು',
    expenseTitlePlaceholder: 'ಉದಾ. ವಿದ್ಯುತ್ ಬಿಲ್',
    category: 'ವರ್ಗ',
    other: 'ಇತರೆ',
    rent: 'ಬಾಡಿಗೆ',
    electricity: 'ವಿದ್ಯುತ್',
    transport: 'ಸಾರಿಗೆ',
    stockPurchase: 'ದಾಸ್ತಾನು ಖರೀದಿ',
    salary: 'ಸಂಬಳ',
    maintenance: 'ನಿರ್ವಹಣೆ',
    expenseAmount: 'ಮೊತ್ತ (₹)',
    enterExpenseAmount: 'ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ',
    expenseDescription: 'ವಿವರಣೆ (ಐಚ್ಛಿಕ)',
    expenseDescriptionPlaceholder: 'ವೆಚ್ಚದ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ',
    recordExpense: 'ವೆಚ್ಚವನ್ನು ದಾಖಲಿಸಿ',
    expenseSummary: 'ವೆಚ್ಚದ ಸಾರಾಂಶ',
    expenseHistory: 'ವೆಚ್ಚದ ಇತಿಹಾಸ',
    noExpensesRecorded: 'ಇನ್ನೂ ಯಾವುದೇ ವೆಚ್ಚಗಳನ್ನು ದಾಖಲಿಸಿಲ್ಲ.',
    expenseRecordedSuccessfully: 'ವೆಚ್ಚವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ದಾಖಲಿಸಲಾಗಿದೆ!',
    invalidExpenseDetails: 'ದಯವಿಟ್ಟು ವೆಚ್ಚದ ಸರಿಯಾದ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    reportsHeading: 'ವ್ಯಾಪಾರ ವರದಿಗಳು',
    reportsDescription: 'ನಿಮ್ಮ ಅಂಗಡಿಯ ಆರ್ಥಿಕ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.',
    recordedSales: 'ದಾಖಲಾದ ಮಾರಾಟ',
    recordedExpenses: 'ದಾಖಲಾದ ವೆಚ್ಚಗಳು',
    netProfit: 'ನಿವ್ವಳ ಲಾಭ',
    estimatedSalesMinusExpenses: 'ಅಂದಾಜು ಮಾರಾಟದಿಂದ ವೆಚ್ಚಗಳನ್ನು ಕಳೆದ ನಂತರ',
    outstandingCustomerPayments: 'ಗ್ರಾಹಕರಿಂದ ಬರಬೇಕಾದ ಬಾಕಿ ಪಾವತಿಗಳು',
    totalTransactions: 'ಒಟ್ಟು ವಹಿವಾಟುಗಳು',
    recordedTransactions: 'ದಾಖಲಾದ ವಹಿವಾಟುಗಳು',
    filteredSales: 'ಫಿಲ್ಟರ್ ಮಾಡಿದ ಮಾರಾಟ',
    salesForSelectedDateFilter: 'ಆಯ್ಕೆ ಮಾಡಿದ ದಿನಾಂಕದ ಫಿಲ್ಟರ್ ಪ್ರಕಾರ ಮಾರಾಟ',
    weeklySales: 'ವಾರದ ಮಾರಾಟ',
    last7DaysFromSelectedDate: 'ಆಯ್ಕೆ ಮಾಡಿದ ದಿನಾಂಕದಿಂದ ಕಳೆದ 7 ದಿನಗಳ ಮಾರಾಟ',
    monthlySales: 'ಮಾಸಿಕ ಮಾರಾಟ',
    salesForSelectedMonth: 'ಆಯ್ಕೆ ಮಾಡಿದ ತಿಂಗಳ ಮಾರಾಟ',
    salesTrend: 'ಮಾರಾಟದ ಪ್ರವೃತ್ತಿ',
    last7Days: 'ಕಳೆದ 7 ದಿನಗಳು',
    sevenDaysEndingYesterday: 'ನಿನ್ನೆ ಮುಕ್ತಾಯಗೊಂಡ ಕಳೆದ 7 ದಿನಗಳು',
    sevenDaysEndingSelectedDate: 'ಆಯ್ಕೆ ಮಾಡಿದ ದಿನಾಂಕದಂದು ಮುಕ್ತಾಯಗೊಳ್ಳುವ 7 ದಿನಗಳು',
    noSalesDataAvailable: 'ಇನ್ನೂ ಯಾವುದೇ ಮಾರಾಟದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.',
    bestSalesDay: 'ಅತ್ಯಧಿಕ ಮಾರಾಟವಾದ ದಿನ',
    highestSalesInLast7Days: 'ಕಳೆದ 7 ದಿನಗಳಲ್ಲಿ ಅತ್ಯಧಿಕ ಮಾರಾಟ',
    expenseCategories: 'ವೆಚ್ಚದ ವರ್ಗಗಳು',
    categoriesCount: 'ವರ್ಗಗಳು',
    noExpenseDataAvailable: 'ಇನ್ನೂ ಯಾವುದೇ ವೆಚ್ಚದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.',
    highestExpense: 'ಅತ್ಯಧಿಕ ವೆಚ್ಚ',
    topCustomers: 'ಪ್ರಮುಖ ಗ್ರಾಹಕರು',
    noCustomerSalesDataAvailable: 'ಇನ್ನೂ ಗ್ರಾಹಕರ ಮಾರಾಟದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ.',
    totalPurchases: 'ಒಟ್ಟು ಖರೀದಿಗಳು',
    udhaarLeaderboard: 'ಸಾಲದ ಪಟ್ಟಿ',
    noPendingUdhaarAvailable: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಬಾಕಿ ಸಾಲವಿಲ್ಲ.',
    paymentRecovery: 'ಪಾವತಿ ವಸೂಲಾತಿ',
    totalRecovered: 'ಒಟ್ಟು ವಸೂಲಾದ ಮೊತ್ತ',
    smartBusinessInsights: 'ಸ್ಮಾರ್ಟ್ ವ್ಯಾಪಾರ ಒಳನೋಟಗಳು',
    insightsCount: 'ಒಳನೋಟಗಳು',
    noBusinessInsightsAvailable: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ವ್ಯಾಪಾರ ಒಳನೋಟಗಳು ಲಭ್ಯವಿಲ್ಲ.',
    mon: 'ಸೋಮವಾರ',
    tue: 'ಮಂಗಳವಾರ',
    wed: 'ಬುಧವಾರ',
    thu: 'ಗುರುವಾರ',
    fri: 'ಶುಕ್ರವಾರ',
    sat: 'ಶನಿವಾರ',
    sun: 'ಭಾನುವಾರ',
    restockAlert: 'ಸ್ಟಾಕ್ ಮರುಪೂರಣ ಎಚ್ಚರಿಕೆ',
    restockAlertMessage: '{count} ಉತ್ಪನ್ನಗಳ ಸ್ಟಾಕ್ ಕಡಿಮೆಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸ್ಟಾಕ್ ತುಂಬಿಸಿ.',
    udhaarAlert: 'ಸಾಲದ ಎಚ್ಚರಿಕೆ',
    salesInsight: 'ಮಾರಾಟದ ಮಾಹಿತಿ',
    salesInsightMessage: 'ಕಳೆದ 7 ದಿನಗಳಲ್ಲಿ {day} ನಿಮ್ಮ ಅತಿ ಹೆಚ್ಚು ಮಾರಾಟದ ದಿನವಾಗಿತ್ತು.',
    expenseInsight: 'ವೆಚ್ಚದ ಮಾಹಿತಿ',
    expenseInsightMessage: 'ನಿಮ್ಮ ಅತಿ ಹೆಚ್ಚು ವೆಚ್ಚ {name} (₹{amount}).',
    udhaarAlertMessage: '{name} ಅವರ ₹{amount} ಬಾಕಿ ಇದೆ.',
  },
  ml: {
    dashboard: 'ഡാഷ്ബോർഡ്',
    sales: 'വിൽപ്പന',
    inventory: 'ശേഖരം',
    today: 'ഇന്ന്',
    yesterday: 'ഇന്നലെ',
    allTime: 'എല്ലാ സമയവും',
    udhaar: 'കടം',
    expenses: 'ചെലവുകൾ',
    reports: 'റിപ്പോർട്ടുകൾ',
    welcome: 'ഇന്ന് നിങ്ങളുടെ ബിസിനസിൽ എന്താണ് നടക്കുന്നത്.',
    eyebrow: 'നിങ്ങളുടെ ബിസിനസ് ഒറ്റനോട്ടത്തിൽ',
    description: 'നിങ്ങളുടെ കട എളുപ്പത്തിൽ നിയന്ത്രിക്കൂ. സംസാരിക്കൂ, കണക്കുകൾ ഞങ്ങൾ നോക്കിക്കൊള്ളാം.',
    totalSales: 'ആകെ വിൽപ്പന',
    totalExpenses: 'ആകെ ചെലവുകൾ',
    totalOrders: 'ആകെ ഓർഡറുകൾ',
    pendingUdhaar: 'ബാക്കി കടം',
    lowStock: 'കുറഞ്ഞ സ്റ്റോക്കുള്ള സാധനങ്ങൾ',
    salesPageEyebrow: 'വിൽപ്പന മാനേജ്മെന്റ്',
    salesHeading: 'നിങ്ങളുടെ വിൽപ്പന നിയന്ത്രിക്കുക.',
    salesDescription: 'പുതിയ വിൽപ്പന രേഖപ്പെടുത്തുകയും നിങ്ങളുടെ ബിസിനസ് ഇടപാടുകൾ നിരീക്ഷിക്കുകയും ചെയ്യുക.',
    recordNewSale: 'പുതിയ വിൽപ്പന രേഖപ്പെടുത്തുക',
    saleFormDescription: 'നിങ്ങളുടെ വിൽപ്പനയുടെ വിശദാംശങ്ങൾ താഴെ നൽകുക.',
    customerName: 'ഉപഭോക്താവിന്റെ പേര്',
    customerPlaceholder: 'ഉപഭോക്താവിന്റെ പേര് നൽകുക',
    productName: 'ഉൽപ്പന്നത്തിന്റെ പേര്',
    selectProduct: 'ഒരു ഉൽപ്പന്നം തിരഞ്ഞെടുക്കുക',
    available: 'ലഭ്യമാണ്',
    quantity: 'അളവ്',
    enterQuantity: 'അളവ് നൽകുക',
    unit: 'യൂണിറ്റ്',
    kilogram: 'കിലോഗ്രാം (kg)',
    gram: 'ഗ്രാം (g)',
    litre: 'ലിറ്റർ',
    millilitre: 'മില്ലിലിറ്റർ (ml)',
    piece: 'കഷണം',
    packet: 'പാക്കറ്റ്',
    dozen: 'ഡസൻ',
    pricePerUnit: 'ഒരു യൂണിറ്റിന്റെ വില (₹)',
    enterPrice: 'വില നൽകുക',
    totalSaleAmount: 'ആകെ വിൽപ്പന തുക',
    recordSale: 'വിൽപ്പന രേഖപ്പെടുത്തുക',
    allSales: 'എല്ലാ വിൽപ്പനകളും',
    recentSalesRecords: 'നിങ്ങളുടെ സമീപകാല വിൽപ്പന രേഖകൾ',
    inventoryPageEyebrow: 'സ്റ്റോക്ക് മാനേജ്മെന്റ്',
    inventoryHeading: 'നിങ്ങളുടെ സ്റ്റോക്ക് നിയന്ത്രിക്കുക.',
    inventoryDescription: 'നിങ്ങളുടെ ഉൽപ്പന്നങ്ങൾ, സ്റ്റോക്ക്, വിലകൾ എന്നിവ നിരീക്ഷിക്കുക.',
    lowStockAlert: 'കുറഞ്ഞ സ്റ്റോക്ക് മുന്നറിയിപ്പ്',
    stockRunningLow: 'സ്റ്റോക്ക് കുറഞ്ഞുവരുന്നു. ദയവായി ഉടൻ സ്റ്റോക്ക് വീണ്ടും നിറയ്ക്കുക!',
    totalStockValue: 'മൊത്തം സ്റ്റോക്ക് മൂല്യം',
    currentInventoryWorth: 'നിലവിലെ സ്റ്റോക്കിന്റെ മൂല്യം',
    restockHistory: 'സ്റ്റോക്ക് നിറച്ച ചരിത്രം',
    records: 'രേഖകൾ',
    noRestockHistory: 'സ്റ്റോക്ക് നിറച്ച ചരിത്രമൊന്നും ലഭ്യമല്ല.',
    added: 'ചേർത്തു',
    stockMovementHistory: 'സ്റ്റോക്ക് മാറ്റങ്ങളുടെ ചരിത്രം',
    noStockMovementHistory: 'സ്റ്റോക്ക് മാറ്റങ്ങളുടെ ചരിത്രമൊന്നും ലഭ്യമല്ല.',
    sold: 'വിറ്റു',
    restocked: 'സ്റ്റോക്ക് നിറച്ചു',
    topSellingProducts: 'ഏറ്റവും കൂടുതൽ വിറ്റഴിക്കപ്പെടുന്ന ഉൽപ്പന്നങ്ങൾ',
    top5: 'മികച്ച 5',
    noSalesData: 'ഇതുവരെ വിൽപ്പന വിവരങ്ങളൊന്നും ലഭ്യമല്ല.',
    highestStockValue: 'ഏറ്റവും ഉയർന്ന സ്റ്റോക്ക് മൂല്യം',
    lowStockProducts: 'കുറഞ്ഞ സ്റ്റോക്കുള്ള ഉൽപ്പന്നങ്ങൾ',
    products: 'ഉൽപ്പന്നങ്ങൾ',
    allProductsSufficientStock: 'എല്ലാ ഉൽപ്പന്നങ്ങൾക്കും ആവശ്യത്തിന് സ്റ്റോക്കുണ്ട്.',
    totalStockMovements: 'മൊത്തം സ്റ്റോക്ക് മാറ്റങ്ങൾ',
    totalMovements: 'മൊത്തം മാറ്റങ്ങൾ',
    salesAndRestockRecords: 'വിൽപ്പന, സ്റ്റോക്ക് നിറയ്ക്കൽ രേഖകൾ',
    enterProductName: 'ഉൽപ്പന്നത്തിന്റെ പേര് നൽകുക',
    editProduct: 'ഉൽപ്പന്നം തിരുത്തുക',
    addNewProduct: 'പുതിയ ഉൽപ്പന്നം ചേർക്കുക',
    enterProductDetails: 'നിങ്ങളുടെ സ്റ്റോക്കിലേക്ക് ഉൽപ്പന്നം ചേർക്കാൻ വിശദാംശങ്ങൾ നൽകുക.',
    updateProduct: 'ഉൽപ്പന്നം അപ്ഡേറ്റ് ചെയ്യുക',
    addProduct: 'ഉൽപ്പന്നം ചേർക്കുക',
    cancel: 'റദ്ദാക്കുക',
    allProducts: 'എല്ലാ ഉൽപ്പന്നങ്ങളും',
    productsInInventory: 'നിങ്ങളുടെ സ്റ്റോക്കിലുള്ള ഉൽപ്പന്നങ്ങൾ',
    searchProducts: 'ഉൽപ്പന്നങ്ങൾ തിരയുക...',
    all: 'എല്ലാം',
    inStock: 'സ്റ്റോക്കിലുണ്ട്',
    exportInventory: 'സ്റ്റോക്ക് പട്ടിക എക്സ്പോർട്ട് ചെയ്യുക',
    exportLowStock: 'കുറഞ്ഞ സ്റ്റോക്ക് പട്ടിക എക്സ്പോർട്ട് ചെയ്യുക',
    noProductsFound: 'ഉൽപ്പന്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല.',
    stockValue: 'സ്റ്റോക്ക് മൂല്യം',
    remaining: 'ബാക്കി',
    per: 'ഓരോ',
    edit: 'തിരുത്തുക',
    delete: 'ഇല്ലാതാക്കുക',
    restock: 'സ്റ്റോക്ക് നിറയ്ക്കുക',
    addStockPrompt: 'എത്ര സ്റ്റോക്ക് ചേർക്കണം?',
    productUpdatedSuccessfully: 'ഉൽപ്പന്നം വിജയകരമായി അപ്ഡേറ്റ് ചെയ്തു!',
    productAddedSuccessfully: 'ഉൽപ്പന്നം വിജയകരമായി ചേർത്തു!',
    confirmDeleteProduct: 'ഈ ഉൽപ്പന്നം തീർച്ചയായും ഇല്ലാതാക്കണോ?',
    productDeletedSuccessfully: 'ഉൽപ്പന്നം വിജയകരമായി ഇല്ലാതാക്കി!',
    invalidRestockQuantity: 'സ്റ്റോക്ക് നിറയ്ക്കാൻ ശരിയായ അളവ് നൽകുക.',
    restockProductNotFound: 'ഉൽപ്പന്നം കണ്ടെത്തിയില്ല.',
    stockUpdatedSuccessfully: 'സ്റ്റോക്ക് വിജയകരമായി അപ്ഡേറ്റ് ചെയ്തു!',
    inventoryExportedSuccessfully: 'സ്റ്റോക്ക് പട്ടിക വിജയകരമായി എക്സ്പോർട്ട് ചെയ്തു!',
    noLowStockProductsFound: 'കുറഞ്ഞ സ്റ്റോക്കുള്ള ഉൽപ്പന്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല.',
    lowStockReportExportedSuccessfully: 'കുറഞ്ഞ സ്റ്റോക്ക് റിപ്പോർട്ട് വിജയകരമായി എക്സ്പോർട്ട് ചെയ്തു!',
    udhaarPageEyebrow: 'കടം മാനേജ്മെന്റ്',
    udhaarHeading: 'ഉപഭോക്താക്കളുടെ കടം നിയന്ത്രിക്കുക.',
    udhaarDescription: 'ഉപഭോക്താക്കളുടെ കുടിശ്ശികയും ബാക്കി പേയ്‌മെന്റുകളും നിരീക്ഷിക്കുക.',
    addNewUdhaar: 'പുതിയ കടം ചേർക്കുക',
    udhaarFormDescription: 'ഉപഭോക്താവിന്റെ കുടിശ്ശിക പേയ്‌മെന്റ് രേഖപ്പെടുത്തുക.',
    udhaarAmount: 'കടത്തിന്റെ തുക (₹)',
    enterAmount: 'തുക നൽകുക',
    addUdhaar: 'കടം ചേർക്കുക',
    customerUdhaar: 'ഉപഭോക്താക്കളുടെ കടം',
    customerRecords: 'ഉപഭോക്തൃ രേഖകൾ',
    total: 'ആകെ',
    paid: 'അടച്ചത്',
    pending: 'ബാക്കി',
    paymentPlaceholder: 'പേയ്‌മെന്റ് ₹',
    receivePayment: 'പേയ്‌മെന്റ് സ്വീകരിക്കുക',
    invalidPaymentAmount: 'ദയവായി ശരിയായ പേയ്‌മെന്റ് തുക നൽകുക.',
    maximumPayment: 'പരമാവധി {amount} രൂപ മാത്രമേ സ്വീകരിക്കാൻ കഴിയൂ.',
    paymentReceived: '{name} എന്ന ഉപഭോക്താവിൽ നിന്ന് {amount} രൂപയുടെ പേയ്‌മെന്റ് വിജയകരമായി സ്വീകരിച്ചു.',
    udhaarAddedSuccessfully: 'കടം വിജയകരമായി ചേർത്തു!',
    expensesPageEyebrow: 'ചെലവ് മാനേജ്മെന്റ്',
    expensesHeading: 'നിങ്ങളുടെ കടയിലെ ചെലവുകൾ നിയന്ത്രിക്കുക.',
    expensesDescription: 'നിങ്ങളുടെ കടയിലെ ദൈനംദിന ചെലവുകളുടെ കണക്ക് സൂക്ഷിക്കുക.',
    recordNewExpense: 'പുതിയ ചെലവ് രേഖപ്പെടുത്തുക',
    expenseTitle: 'ചെലവിന്റെ പേര്',
    expenseTitlePlaceholder: 'ഉദാ. വൈദ്യുതി ബിൽ',
    category: 'വിഭാഗം',
    other: 'മറ്റുള്ളവ',
    rent: 'വാടക',
    electricity: 'വൈദ്യുതി',
    transport: 'ഗതാഗതം',
    stockPurchase: 'സ്റ്റോക്ക് വാങ്ങൽ',
    salary: 'ശമ്പളം',
    maintenance: 'അറ്റകുറ്റപ്പണി',
    expenseAmount: 'തുക (₹)',
    enterExpenseAmount: 'തുക നൽകുക',
    expenseDescription: 'വിവരണം (ഓപ്ഷണൽ)',
    expenseDescriptionPlaceholder: 'ചെലവിന്റെ വിശദാംശങ്ങൾ ചേർക്കുക',
    recordExpense: 'ചെലവ് രേഖപ്പെടുത്തുക',
    expenseSummary: 'ചെലവുകളുടെ സംഗ്രഹം',
    expenseHistory: 'ചെലവുകളുടെ ചരിത്രം',
    noExpensesRecorded: 'ഇതുവരെ ചെലവുകളൊന്നും രേഖപ്പെടുത്തിയിട്ടില്ല.',
    expenseRecordedSuccessfully: 'ചെലവ് വിജയകരമായി രേഖപ്പെടുത്തി!',
    invalidExpenseDetails: 'ദയവായി ചെലവിന്റെ ശരിയായ വിവരങ്ങൾ നൽകുക.',
    reportsHeading: 'ബിസിനസ് റിപ്പോർട്ടുകൾ',
    reportsDescription: 'നിങ്ങളുടെ കടയുടെ സാമ്പത്തിക പ്രകടനം മനസ്സിലാക്കുക.',
    recordedSales: 'രേഖപ്പെടുത്തിയ വിൽപ്പന',
    recordedExpenses: 'രേഖപ്പെടുത്തിയ ചെലവുകൾ',
    netProfit: 'അറ്റാദായം',
    estimatedSalesMinusExpenses: 'കണക്കാക്കിയ വിൽപ്പനയിൽ നിന്ന് ചെലവുകൾ കുറച്ചത്',
    outstandingCustomerPayments: 'ഉപഭോക്താക്കളിൽ നിന്ന് ലഭിക്കാനുള്ള കുടിശ്ശിക',
    totalTransactions: 'ആകെ ഇടപാടുകൾ',
    recordedTransactions: 'രേഖപ്പെടുത്തിയ ഇടപാടുകൾ',
    filteredSales: 'ഫിൽട്ടർ ചെയ്ത വിൽപ്പന',
    salesForSelectedDateFilter: 'തിരഞ്ഞെടുത്ത തീയതി ഫിൽട്ടർ അനുസരിച്ചുള്ള വിൽപ്പന',
    weeklySales: 'പ്രതിവാര വിൽപ്പന',
    last7DaysFromSelectedDate: 'തിരഞ്ഞെടുത്ത തീയതി മുതൽ കഴിഞ്ഞ 7 ദിവസത്തെ വിൽപ്പന',
    monthlySales: 'പ്രതിമാസ വിൽപ്പന',
    salesForSelectedMonth: 'തിരഞ്ഞെടുത്ത മാസത്തിലെ വിൽപ്പന',
    salesTrend: 'വിൽപ്പനയുടെ പ്രവണത',
    last7Days: 'കഴിഞ്ഞ 7 ദിവസങ്ങൾ',
    sevenDaysEndingYesterday: 'ഇന്നലെ അവസാനിച്ച കഴിഞ്ഞ 7 ദിവസങ്ങൾ',
    sevenDaysEndingSelectedDate: 'തിരഞ്ഞെടുത്ത തീയതിയിൽ അവസാനിക്കുന്ന 7 ദിവസങ്ങൾ',
    noSalesDataAvailable: 'ഇതുവരെ വിൽപ്പന വിവരങ്ങളൊന്നും ലഭ്യമല്ല.',
    bestSalesDay: 'ഏറ്റവും മികച്ച വിൽപ്പന നടന്ന ദിവസം',
    highestSalesInLast7Days: 'കഴിഞ്ഞ 7 ദിവസങ്ങളിലെ ഏറ്റവും ഉയർന്ന വിൽപ്പന',
    expenseCategories: 'ചെലവുകളുടെ വിഭാഗങ്ങൾ',
    categoriesCount: 'വിഭാഗങ്ങൾ',
    noExpenseDataAvailable: 'ഇതുവരെ ചെലവ് വിവരങ്ങളൊന്നും ലഭ്യമല്ല.',
    highestExpense: 'ഏറ്റവും ഉയർന്ന ചെലവ്',
    topCustomers: 'മികച്ച ഉപഭോക്താക്കൾ',
    noCustomerSalesDataAvailable: 'ഉപഭോക്താക്കളുടെ വിൽപ്പന വിവരങ്ങളൊന്നും ഇതുവരെ ലഭ്യമല്ല.',
    totalPurchases: 'ആകെ വാങ്ങലുകൾ',
    udhaarLeaderboard: 'കുടിശ്ശിക പട്ടിക',
    noPendingUdhaarAvailable: 'നിലവിൽ കുടിശ്ശികയുള്ള കടമൊന്നുമില്ല.',
    paymentRecovery: 'പേയ്‌മെന്റ് തിരിച്ചുപിടിക്കൽ',
    totalRecovered: 'ആകെ ലഭിച്ച തുക',
    smartBusinessInsights: 'സ്മാർട്ട് ബിസിനസ് വിവരങ്ങൾ',
    insightsCount: 'വിവരങ്ങൾ',
    noBusinessInsightsAvailable: 'നിലവിൽ ബിസിനസ് വിവരങ്ങളൊന്നും ലഭ്യമല്ല.',
    mon: 'തിങ്കളാഴ്ച',
    tue: 'ചൊവ്വാഴ്ച',
    wed: 'ബുധനാഴ്ച',
    thu: 'വ്യാഴാഴ്ച',
    fri: 'വെള്ളിയാഴ്ച',
    sat: 'ശനിയാഴ്ച',
    sun: 'ഞായറാഴ്ച',
    restockAlert: 'സ്റ്റോക്ക് വീണ്ടും നിറയ്ക്കാനുള്ള മുന്നറിയിപ്പ്',
    restockAlertMessage: '{count} ഉൽപ്പന്നങ്ങളുടെ സ്റ്റോക്ക് കുറവാണ്. ദയവായി വീണ്ടും സ്റ്റോക്ക് നിറയ്ക്കുക.',
    udhaarAlert: 'കടം സംബന്ധിച്ച മുന്നറിയിപ്പ്',
    salesInsight: 'വിൽപ്പന വിവരം',
    salesInsightMessage: 'കഴിഞ്ഞ 7 ദിവസങ്ങളിൽ {day} ആയിരുന്നു നിങ്ങളുടെ ഏറ്റവും കൂടുതൽ വിൽപ്പന നടന്ന ദിവസം.',
    expenseInsight: 'ചെലവ് വിവരം',
    expenseInsightMessage: 'നിങ്ങളുടെ ഏറ്റവും ഉയർന്ന ചെലവ് {name} (₹{amount}) ആണ്.',
    udhaarAlertMessage: '{name}യുടെ ₹{amount} കുടിശ്ശികയുണ്ട്.',
  },
}

const dashboardCardTranslations = {
  hi: {
    recentTransactions: 'हाल के लेन-देन',
    latestActivity: 'आपकी हाल की व्यावसायिक गतिविधि',
    viewAll: 'सभी देखें',
    stockAlerts: 'स्टॉक अलर्ट',
    itemsRunningLow: 'कम हो रहा स्टॉक',
    amulMilk: 'अमूल दूध',
    basmatiRice: 'बासमती चावल',
    cookingOil: 'खाना पकाने का तेल',
    only4Packs: 'सिर्फ 4 पैकेट बचे हैं',
    only2Kg: 'सिर्फ 2 किलो बचा है',
    only3Bottles: 'सिर्फ 3 बोतलें बची हैं',
    low: 'कम',
    high: 'ज्यादा',
  },
  en: {
    recentTransactions: 'Recent Transactions',
    latestActivity: 'Your latest business activity',
    viewAll: 'View all',
    stockAlerts: 'Stock Alerts',
    itemsRunningLow: 'Items running low',
    amulMilk: 'Amul Milk',
    basmatiRice: 'Basmati Rice',
    cookingOil: 'Cooking Oil',
    only4Packs: 'Only 4 packs left',
    only2Kg: 'Only 2 kg left',
    only3Bottles: 'Only 3 bottles left',
    low: 'Low',
    high: 'High',
  },
  hinglish: {
    recentTransactions: 'Recent Transactions',
    latestActivity: 'Aapki latest business activity',
    viewAll: 'Sab dekhein',
    stockAlerts: 'Stock Alerts',
    itemsRunningLow: 'Kam ho raha stock',
    amulMilk: 'Amul Milk',
    basmatiRice: 'Basmati Rice',
    cookingOil: 'Cooking Oil',
    only4Packs: 'Sirf 4 packs bache hain',
    only2Kg: 'Sirf 2 kg bacha hai',
    only3Bottles: 'Sirf 3 bottles bachi hain',
    low: 'Kam',
    high: 'Zyada',
  },
  bn: {
    recentTransactions: 'সাম্প্রতিক লেনদেন',
    latestActivity: 'আপনার সাম্প্রতিক ব্যবসায়িক কার্যকলাপ',
    viewAll: 'সব দেখুন',
    stockAlerts: 'স্টক সতর্কতা',
    itemsRunningLow: 'কমে আসছে এমন পণ্য',
    amulMilk: 'আমুল দুধ',
    basmatiRice: 'বাসমতি চাল',
    cookingOil: 'রান্নার তেল',
    only4Packs: 'মাত্র ৪ প্যাকেট বাকি',
    only2Kg: 'মাত্র ২ কেজি বাকি',
    only3Bottles: 'মাত্র ৩ বোতল বাকি',
    low: 'কম',
    high: 'বেশি',
  },
  ta: {
    recentTransactions: 'சமீபத்திய பரிவர்த்தனைகள்',
    latestActivity: 'உங்கள் சமீபத்திய வணிகச் செயல்பாடு',
    viewAll: 'அனைத்தையும் காண்க',
    stockAlerts: 'சரக்கு எச்சரிக்கைகள்',
    itemsRunningLow: 'குறைந்து வரும் சரக்கு',
    amulMilk: 'அமுல் பால்',
    basmatiRice: 'பாஸ்மதி அரிசி',
    cookingOil: 'சமையல் எண்ணெய்',
    only4Packs: '4 பாக்கெட்டுகள் மட்டுமே உள்ளன',
    only2Kg: '2 கிலோ மட்டுமே உள்ளது',
    only3Bottles: '3 பாட்டில்கள் மட்டுமே உள்ளன',
    low: 'குறைவு',
    high: 'அதிகம்',
  },
  te: {
    recentTransactions: 'ఇటీవలి లావాదేవీలు',
    latestActivity: 'మీ తాజా వ్యాపార కార్యకలాపాలు',
    viewAll: 'అన్నీ చూడండి',
    stockAlerts: 'స్టాక్ హెచ్చరికలు',
    itemsRunningLow: 'తగ్గుతున్న నిల్వలు',
    amulMilk: 'అమూల్ పాలు',
    basmatiRice: 'బాస్మతి బియ్యం',
    cookingOil: 'వంట నూనె',
    only4Packs: 'కేవలం 4 ప్యాకెట్లు మాత్రమే మిగిలాయి',
    only2Kg: 'కేవలం 2 కిలోలు మాత్రమే మిగిలాయి',
    only3Bottles: 'కేవలం 3 సీసాలు మాత్రమే మిగిలాయి',
    low: 'తక్కువ',
    high: 'ఎక్కువ',
  },
  mr: {
    recentTransactions: 'अलीकडील व्यवहार',
    latestActivity: 'तुमच्या अलीकडील व्यावसायिक घडामोडी',
    viewAll: 'सर्व पहा',
    stockAlerts: 'साठा सूचना',
    itemsRunningLow: 'कमी होत असलेला साठा',
    amulMilk: 'अमूल दूध',
    basmatiRice: 'बासमती तांदूळ',
    cookingOil: 'स्वयंपाकाचे तेल',
    only4Packs: 'फक्त 4 पॅकेट शिल्लक',
    only2Kg: 'फक्त 2 किलो शिल्लक',
    only3Bottles: 'फक्त 3 बाटल्या शिल्लक',
    low: 'कमी',
    high: 'जास्त',
  },
  gu: {
    recentTransactions: 'તાજેતરના વ્યવહારો',
    latestActivity: 'તમારી તાજેતરની વ્યવસાયિક પ્રવૃત્તિ',
    viewAll: 'બધું જુઓ',
    stockAlerts: 'સ્ટોક ચેતવણીઓ',
    itemsRunningLow: 'ઘટતો સ્ટોક',
    amulMilk: 'અમૂલ દૂધ',
    basmatiRice: 'બાસમતી ચોખા',
    cookingOil: 'રસોઈનું તેલ',
    only4Packs: 'ફક્ત 4 પેકેટ બાકી',
    only2Kg: 'ફક્ત 2 કિલો બાકી',
    only3Bottles: 'ફક્ત 3 બોટલ બાકી',
    low: 'ઓછું',
    high: 'વધુ',
  },
  pa: {
    recentTransactions: 'ਹਾਲੀਆ ਲੈਣ-ਦੇਣ',
    latestActivity: 'ਤੁਹਾਡੀ ਤਾਜ਼ਾ ਕਾਰੋਬਾਰੀ ਗਤੀਵਿਧੀ',
    viewAll: 'ਸਭ ਦੇਖੋ',
    stockAlerts: 'ਸਟਾਕ ਚੇਤਾਵਨੀਆਂ',
    itemsRunningLow: 'ਘਟ ਰਿਹਾ ਸਟਾਕ',
    amulMilk: 'ਅਮੂਲ ਦੁੱਧ',
    basmatiRice: 'ਬਾਸਮਤੀ ਚੌਲ',
    cookingOil: 'ਖਾਣਾ ਪਕਾਉਣ ਦਾ ਤੇਲ',
    only4Packs: 'ਸਿਰਫ਼ 4 ਪੈਕ ਬਾਕੀ ਹਨ',
    only2Kg: 'ਸਿਰਫ਼ 2 ਕਿਲੋ ਬਾਕੀ ਹੈ',
    only3Bottles: 'ਸਿਰਫ਼ 3 ਬੋਤਲਾਂ ਬਾਕੀ ਹਨ',
    low: 'ਘੱਟ',
    high: 'ਜ਼ਿਆਦਾ',
  },
  kn: {
    recentTransactions: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳು',
    latestActivity: 'ನಿಮ್ಮ ಇತ್ತೀಚಿನ ವ್ಯಾಪಾರ ಚಟುವಟಿಕೆ',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
    stockAlerts: 'ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆಗಳು',
    itemsRunningLow: 'ಕಡಿಮೆಯಾಗುತ್ತಿರುವ ದಾಸ್ತಾನು',
    amulMilk: 'ಅಮೂಲ್ ಹಾಲು',
    basmatiRice: 'ಬಾಸ್ಮತಿ ಅಕ್ಕಿ',
    cookingOil: 'ಅಡುಗೆ ಎಣ್ಣೆ',
    only4Packs: 'ಕೇವಲ 4 ಪ್ಯಾಕ್‌ಗಳು ಉಳಿದಿವೆ',
    only2Kg: 'ಕೇವಲ 2 ಕೆಜಿ ಉಳಿದಿದೆ',
    only3Bottles: 'ಕೇವಲ 3 ಬಾಟಲಿಗಳು ಉಳಿದಿವೆ',
    low: 'ಕಡಿಮೆ',
    high: 'ಹೆಚ್ಚು',
  },
  ml: {
    recentTransactions: 'സമീപകാല ഇടപാടുകൾ',
    latestActivity: 'നിങ്ങളുടെ ഏറ്റവും പുതിയ ബിസിനസ് പ്രവർത്തനങ്ങൾ',
    viewAll: 'എല്ലാം കാണുക',
    stockAlerts: 'സ്റ്റോക്ക് മുന്നറിയിപ്പുകൾ',
    itemsRunningLow: 'കുറഞ്ഞുവരുന്ന സ്റ്റോക്ക്',
    amulMilk: 'അമുൽ പാൽ',
    basmatiRice: 'ബസ്മതി അരി',
    cookingOil: 'പാചക എണ്ണ',
    only4Packs: '4 പാക്കറ്റുകൾ മാത്രം ബാക്കി',
    only2Kg: '2 കിലോ മാത്രം ബാക്കി',
    only3Bottles: '3 കുപ്പികൾ മാത്രം ബാക്കി',
    low: 'കുറവ്',
    high: 'കൂടുതൽ',
  },
}

const voiceAssistantTranslations = {
  hi: {
    voiceTag: 'आपका स्मार्ट दुकान सहायक',
    trySaying: 'ऐसे बोलकर देखें:',
    voiceExample1: 'चावल का दाम 90 रुपये कर दो',
    voiceExample2: 'राहुल को 2 किलो चावल 60 रुपये किलो बेचा',
    voiceExample3: 'आज 500 रुपये की बिक्री हुई',
    voiceExample4: 'मेरा स्टॉक दिखाओ',
    listening: 'सुन रहा है...',
    tapToSpeak: 'बोलने के लिए दबाएं',
    canSpeak: 'हिंदी • हिंग्लिश • अंग्रेज़ी',
    voiceHeadingStart: 'बस बोलिए,',
    voiceHeadingHighlight: 'दुकान संभालिए।',
    greeting: 'नमस्ते! आज दुकान का हिसाब शुरू करें?',
    listeningPrompt: 'सुन रहा हूँ... बोलिए!',
    recordingFailed: 'आवाज़ रिकॉर्ड नहीं हुई। दोबारा कोशिश करें।',
    processingVoice: 'आपकी आवाज़ समझ रहा हूँ...',
    notUnderstood: 'आवाज़ समझ नहीं आई। दोबारा बोलिए।',
    voiceError: 'आवाज़ प्रोसेस करने में दिक्कत हुई। दोबारा कोशिश करें।',
    micPermissionError: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र की परमिशन चेक करें।',
    sidebarHelpTitle: 'थोड़ी मदद चाहिए?',
    sidebarHelpDescription: 'आपका वॉइस असिस्टेंट हमेशा तैयार है।',
    sidebarTryVoice: 'वॉइस असिस्टेंट आज़माएं →',
    sidebarTestVoice: 'हिंदी आवाज़ जांचें',
  },
  en: {
    voiceTag: 'YOUR SMART SHOP ASSISTANT',
    trySaying: 'Try saying:',
    voiceExample1: 'Change rice price to 90 rupees',
    voiceExample2: 'Sold 2 kg rice to Rahul at 60 rupees per kg',
    voiceExample3: 'Today I made sales worth 500 rupees',
    voiceExample4: 'Show my stock',
    listening: 'Listening...',
    tapToSpeak: 'Tap to speak',
    canSpeak: 'Hindi • Hinglish • English',
    voiceHeadingStart: 'Just speak,',
    voiceHeadingHighlight: 'Manage your Shop.',
    greeting: 'Hello! Shall we start managing your shop today?',
    listeningPrompt: 'Listening... Please speak!',
    recordingFailed: 'Audio was not recorded. Please try again.',
    processingVoice: 'Understanding your voice...',
    notUnderstood: 'I could not understand. Please speak again.',
    voiceError: 'There was a problem processing your voice. Please try again.',
    micPermissionError: 'Microphone access denied. Please check browser permissions.',
    sidebarHelpTitle: 'Need a little help?',
    sidebarHelpDescription: 'Your voice assistant is always ready.',
    sidebarTryVoice: 'Try voice assistant →',
    sidebarTestVoice: 'Test Hindi Voice',
  },
  hinglish: {
    voiceTag: 'Aapka Smart Shop Assistant',
    trySaying: 'Aise bolkar dekhiye:',
    voiceExample1: 'Rice ka price 90 rupaye kar do',
    voiceExample2: 'Rahul ko 2 kilo chawal 60 rupaye kilo becha',
    voiceExample3: 'Aaj 500 rupaye ki sale hui',
    voiceExample4: 'Mera stock dikhao',
    listening: 'Sun raha hai...',
    tapToSpeak: 'Bolne ke liye tap karein',
    canSpeak: 'Hindi • Hinglish • English',
    voiceHeadingStart: 'Bas boliye,',
    voiceHeadingHighlight: 'dukaan sambhaliye.',
    greeting: 'Namaste! Aaj aapki dukaan ka hisaab shuru karein?',
    listeningPrompt: 'Sun raha hoon... Boliye!',
    recordingFailed: 'Awaaz record nahi hui. Dobara try karein.',
    processingVoice: 'Aapki awaaz samajh raha hoon...',
    notUnderstood: 'Awaaz samajh nahi aayi. Dobara boliye.',
    voiceError: 'Voice process karne mein dikkat hui. Dobara try karein.',
    micPermissionError: 'Microphone access nahi mila. Browser permission check karein.',
    sidebarHelpTitle: 'Thodi help chahiye?',
    sidebarHelpDescription: 'Aapka voice assistant hamesha ready hai.',
    sidebarTryVoice: 'Voice assistant try karein →',
    sidebarTestVoice: 'Hindi Voice Test karein',
  },
  bn: {
    voiceTag: 'আপনার স্মার্ট দোকান সহকারী',
    trySaying: 'এভাবে বলুন:',
    voiceExample1: 'চালের দাম ৯০ টাকা করুন',
    voiceExample2: 'রাহুলকে প্রতি কেজি ৬০ টাকায় ২ কেজি চাল বিক্রি করেছি',
    voiceExample3: 'আজ ৫০০ টাকার বিক্রি হয়েছে',
    voiceExample4: 'আমার স্টক দেখান',
    listening: 'শুনছি...',
    tapToSpeak: 'বলতে ট্যাপ করুন',
    canSpeak: 'হিন্দি • হিংলিশ • ইংরেজি',
    voiceHeadingStart: 'শুধু বলুন,',
    voiceHeadingHighlight: 'দোকান সামলান।',
    greeting: 'নমস্কার! আজ আপনার দোকানের হিসাব শুরু করব?',
    listeningPrompt: 'শুনছি... বলুন!',
    recordingFailed: 'অডিও রেকর্ড করা যায়নি। আবার চেষ্টা করুন।',
    processingVoice: 'আপনার কথা বুঝতে চেষ্টা করছি...',
    notUnderstood: 'আপনার কথা বুঝতে পারিনি। আবার বলুন।',
    voiceError: 'ভয়েস প্রসেস করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    micPermissionError: 'মাইক্রোফোনের অনুমতি পাওয়া যায়নি। ব্রাউজারের পারমিশন পরীক্ষা করুন।',
    sidebarHelpTitle: 'একটু সাহায্য দরকার?',
    sidebarHelpDescription: 'আপনার ভয়েস অ্যাসিস্ট্যান্ট সবসময় প্রস্তুত।',
    sidebarTryVoice: 'ভয়েস অ্যাসিস্ট্যান্ট ব্যবহার করুন →',
    sidebarTestVoice: 'হিন্দি ভয়েস পরীক্ষা করুন',
  },
  ta: {
    voiceTag: 'உங்கள் ஸ்மார்ட் கடை உதவியாளர்',
    trySaying: 'இப்படிச் சொல்லிப் பாருங்கள்:',
    voiceExample1: 'அரிசி விலையை 90 ரூபாயாக மாற்றுங்கள்',
    voiceExample2: 'ராகுலுக்கு கிலோ 60 ரூபாய்க்கு 2 கிலோ அரிசி விற்றேன்',
    voiceExample3: 'இன்று 500 ரூபாய்க்கு விற்பனை நடந்தது',
    voiceExample4: 'எனது சரக்கைக் காட்டுங்கள்',
    listening: 'கேட்டுக்கொண்டிருக்கிறது...',
    tapToSpeak: 'பேசத் தொட தட்டவும்',
    canSpeak: 'இந்தி • ஹிங்லிஷ் • ஆங்கிலம்',
    voiceHeadingStart: 'பேசுங்கள்,',
    voiceHeadingHighlight: 'கடையை நிர்வகியுங்கள்.',
    greeting: 'வணக்கம்! இன்று உங்கள் கடையின் கணக்கைத் தொடங்கலாமா?',
    listeningPrompt: 'கேட்கிறேன்... சொல்லுங்கள்!',
    recordingFailed: 'குரலைப் பதிவு செய்ய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    processingVoice: 'உங்கள் குரலைப் புரிந்துகொள்கிறேன்...',
    notUnderstood: 'உங்கள் குரல் புரியவில்லை. மீண்டும் சொல்லுங்கள்.',
    voiceError: 'குரலைச் செயலாக்குவதில் சிக்கல் ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.',
    micPermissionError: 'மைக்ரோஃபோன் அனுமதி கிடைக்கவில்லை. உலாவி அனுமதியைச் சரிபார்க்கவும்.',
    sidebarHelpTitle: 'கொஞ்சம் உதவி வேண்டுமா?',
    sidebarHelpDescription: 'உங்கள் குரல் உதவியாளர் எப்போதும் தயாராக இருக்கிறார்.',
    sidebarTryVoice: 'குரல் உதவியாளரை முயற்சிக்கவும் →',
    sidebarTestVoice: 'இந்தி குரலைச் சோதிக்கவும்',
  },
  te: {
    voiceTag: 'మీ స్మార్ట్ షాప్ అసిస్టెంట్',
    trySaying: 'ఇలా చెప్పి చూడండి:',
    voiceExample1: 'బియ్యం ధరను 90 రూపాయలకు మార్చండి',
    voiceExample2: 'రాహుల్‌కు కిలో 60 రూపాయలకు 2 కిలోల బియ్యం అమ్మాను',
    voiceExample3: 'ఈరోజు 500 రూపాయల అమ్మకాలు జరిగాయి',
    voiceExample4: 'నా స్టాక్ చూపించండి',
    listening: 'వింటోంది...',
    tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
    canSpeak: 'హిందీ • హింగ్లిష్ • ఇంగ్లీష్',
    voiceHeadingStart: 'చెప్పండి,',
    voiceHeadingHighlight: 'మీ దుకాణాన్ని నిర్వహించండి.',
    greeting: 'నమస్కారం! ఈరోజు మీ దుకాణం లెక్కలు ప్రారంభిద్దామా?',
    listeningPrompt: 'వింటున్నాను... చెప్పండి!',
    recordingFailed: 'ఆడియో రికార్డ్ కాలేదు. మళ్లీ ప్రయత్నించండి.',
    processingVoice: 'మీ మాటలను అర్థం చేసుకుంటున్నాను...',
    notUnderstood: 'మీ మాటలు అర్థం కాలేదు. మళ్లీ చెప్పండి.',
    voiceError: 'వాయిస్ ప్రాసెస్ చేయడంలో సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.',
    micPermissionError: 'మైక్రోఫోన్ అనుమతి లభించలేదు. బ్రౌజర్ అనుమతులను తనిఖీ చేయండి.',
    sidebarHelpTitle: 'కొంచెం సహాయం కావాలా?',
    sidebarHelpDescription: 'మీ వాయిస్ అసిస్టెంట్ ఎల్లప్పుడూ సిద్ధంగా ఉంటుంది.',
    sidebarTryVoice: 'వాయిస్ అసిస్టెంట్‌ను ప్రయత్నించండి →',
    sidebarTestVoice: 'హిందీ వాయిస్‌ను పరీక్షించండి',
  },
  mr: {
    voiceTag: 'तुमचा स्मार्ट दुकान सहाय्यक',
    trySaying: 'असे बोलून पाहा:',
    voiceExample1: 'तांदळाची किंमत 90 रुपये करा',
    voiceExample2: 'राहुलला 60 रुपये किलो दराने 2 किलो तांदूळ विकला',
    voiceExample3: 'आज 500 रुपयांची विक्री झाली',
    voiceExample4: 'माझा साठा दाखवा',
    listening: 'ऐकत आहे...',
    tapToSpeak: 'बोलण्यासाठी टॅप करा',
    canSpeak: 'हिंदी • हिंग्लिश • इंग्रजी',
    voiceHeadingStart: 'फक्त बोला,',
    voiceHeadingHighlight: 'दुकान सांभाळा.',
    greeting: 'नमस्कार! आज आपल्या दुकानाचा हिशोब सुरू करूया का?',
    listeningPrompt: 'ऐकत आहे... बोला!',
    recordingFailed: 'आवाज रेकॉर्ड झाला नाही. पुन्हा प्रयत्न करा.',
    processingVoice: 'तुमचा आवाज समजून घेत आहे...',
    notUnderstood: 'तुमचा आवाज समजला नाही. पुन्हा बोला.',
    voiceError: 'आवाज प्रक्रिया करताना अडचण आली. पुन्हा प्रयत्न करा.',
    micPermissionError: 'मायक्रोफोनची परवानगी मिळाली नाही. ब्राउझरची परवानगी तपासा.',
    sidebarHelpTitle: 'थोडी मदत हवी आहे का?',
    sidebarHelpDescription: 'तुमचा व्हॉइस असिस्टंट नेहमी तयार आहे.',
    sidebarTryVoice: 'व्हॉइस असिस्टंट वापरून पहा →',
    sidebarTestVoice: 'हिंदी आवाज तपासा',
  },
  gu: {
    voiceTag: 'તમારો સ્માર્ટ દુકાન સહાયક',
    trySaying: 'આવું બોલીને જુઓ:',
    voiceExample1: 'ચોખાનો ભાવ 90 રૂપિયા કરો',
    voiceExample2: 'રાહુલને 60 રૂપિયા કિલોના ભાવે 2 કિલો ચોખા વેચ્યા',
    voiceExample3: 'આજે 500 રૂપિયાનું વેચાણ થયું',
    voiceExample4: 'મારો સ્ટોક બતાવો',
    listening: 'સાંભળી રહ્યું છે...',
    tapToSpeak: 'બોલવા માટે ટેપ કરો',
    canSpeak: 'હિન્દી • હિંગ્લિશ • અંગ્રેજી',
    voiceHeadingStart: 'બસ બોલો,',
    voiceHeadingHighlight: 'દુકાન સંભાળો.',
    greeting: 'નમસ્તે! આજે તમારી દુકાનનો હિસાબ શરૂ કરીએ?',
    listeningPrompt: 'સાંભળી રહ્યો છું... બોલો!',
    recordingFailed: 'અવાજ રેકોર્ડ થયો નથી. ફરી પ્રયાસ કરો.',
    processingVoice: 'તમારો અવાજ સમજી રહ્યો છું...',
    notUnderstood: 'તમારો અવાજ સમજાયો નથી. ફરી બોલો.',
    voiceError: 'અવાજ પ્રોસેસ કરવામાં મુશ્કેલી આવી. ફરી પ્રયાસ કરો.',
    micPermissionError: 'માઇક્રોફોનની પરવાનગી મળી નથી. બ્રાઉઝરની પરવાનગી તપાસો.',
    sidebarHelpTitle: 'થોડી મદદ જોઈએ છે?',
    sidebarHelpDescription: 'તમારો વૉઇસ આસિસ્ટન્ટ હંમેશા તૈયાર છે.',
    sidebarTryVoice: 'વૉઇસ આસિસ્ટન્ટ અજમાવો →',
    sidebarTestVoice: 'હિન્દી અવાજ તપાસો',
  },
  pa: {
    voiceTag: 'ਤੁਹਾਡਾ ਸਮਾਰਟ ਦੁਕਾਨ ਸਹਾਇਕ',
    trySaying: 'ਇਸ ਤਰ੍ਹਾਂ ਬੋਲ ਕੇ ਦੇਖੋ:',
    voiceExample1: 'ਚੌਲਾਂ ਦੀ ਕੀਮਤ 90 ਰੁਪਏ ਕਰ ਦਿਓ',
    voiceExample2: 'ਰਾਹੁਲ ਨੂੰ 60 ਰੁਪਏ ਕਿਲੋ ਦੇ ਹਿਸਾਬ ਨਾਲ 2 ਕਿਲੋ ਚੌਲ ਵੇਚੇ',
    voiceExample3: 'ਅੱਜ 500 ਰੁਪਏ ਦੀ ਵਿਕਰੀ ਹੋਈ',
    voiceExample4: 'ਮੇਰਾ ਸਟਾਕ ਦਿਖਾਓ',
    listening: 'ਸੁਣ ਰਿਹਾ ਹੈ...',
    tapToSpeak: 'ਬੋਲਣ ਲਈ ਟੈਪ ਕਰੋ',
    canSpeak: 'ਹਿੰਦੀ • ਹਿੰਗਲਿਸ਼ • ਅੰਗਰੇਜ਼ੀ',
    voiceHeadingStart: 'ਬਸ ਬੋਲੋ,',
    voiceHeadingHighlight: 'ਆਪਣੀ ਦੁਕਾਨ ਸੰਭਾਲੋ।',
    greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਅੱਜ ਆਪਣੀ ਦੁਕਾਨ ਦਾ ਹਿਸਾਬ ਸ਼ੁਰੂ ਕਰੀਏ?',
    listeningPrompt: 'ਸੁਣ ਰਿਹਾ ਹਾਂ... ਬੋਲੋ!',
    recordingFailed: 'ਆਵਾਜ਼ ਰਿਕਾਰਡ ਨਹੀਂ ਹੋਈ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    processingVoice: 'ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸਮਝ ਰਿਹਾ ਹਾਂ...',
    notUnderstood: 'ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸਮਝ ਨਹੀਂ ਆਈ। ਦੁਬਾਰਾ ਬੋਲੋ।',
    voiceError: 'ਆਵਾਜ਼ ਪ੍ਰੋਸੈਸ ਕਰਨ ਵਿੱਚ ਸਮੱਸਿਆ ਆਈ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    micPermissionError: 'ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਇਜਾਜ਼ਤ ਚੈੱਕ ਕਰੋ।',
    sidebarHelpTitle: 'ਥੋੜ੍ਹੀ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?',
    sidebarHelpDescription: 'ਤੁਹਾਡਾ ਵੌਇਸ ਅਸਿਸਟੈਂਟ ਹਮੇਸ਼ਾ ਤਿਆਰ ਹੈ।',
    sidebarTryVoice: 'ਵੌਇਸ ਅਸਿਸਟੈਂਟ ਅਜ਼ਮਾਓ →',
    sidebarTestVoice: 'ਹਿੰਦੀ ਆਵਾਜ਼ ਦੀ ਜਾਂਚ ਕਰੋ',
  },
  kn: {
    voiceTag: 'ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಅಂಗಡಿ ಸಹಾಯಕ',
    trySaying: 'ಹೀಗೆ ಹೇಳಿ ನೋಡಿ:',
    voiceExample1: 'ಅಕ್ಕಿಯ ಬೆಲೆಯನ್ನು 90 ರೂಪಾಯಿಗೆ ಬದಲಾಯಿಸಿ',
    voiceExample2: 'ರಾಹುಲ್‌ಗೆ ಕೆಜಿಗೆ 60 ರೂಪಾಯಿಯಂತೆ 2 ಕೆಜಿ ಅಕ್ಕಿ ಮಾರಿದ್ದೇನೆ',
    voiceExample3: 'ಇಂದು 500 ರೂಪಾಯಿ ಮಾರಾಟವಾಗಿದೆ',
    voiceExample4: 'ನನ್ನ ದಾಸ್ತಾನು ತೋರಿಸಿ',
    listening: 'ಕೇಳುತ್ತಿದೆ...',
    tapToSpeak: 'ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
    canSpeak: 'ಹಿಂದಿ • ಹಿಂಗ್ಲಿಷ್ • ಇಂಗ್ಲಿಷ್',
    voiceHeadingStart: 'ಮಾತನಾಡಿ,',
    voiceHeadingHighlight: 'ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು ನಿರ್ವಹಿಸಿ.',
    greeting: 'ನಮಸ್ಕಾರ! ಇಂದು ನಿಮ್ಮ ಅಂಗಡಿಯ ಲೆಕ್ಕಾಚಾರ ಪ್ರಾರಂಭಿಸೋಣವೇ?',
    listeningPrompt: 'ಕೇಳುತ್ತಿದ್ದೇನೆ... ಹೇಳಿ!',
    recordingFailed: 'ಧ್ವನಿಯನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    processingVoice: 'ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...',
    notUnderstood: 'ನಿಮ್ಮ ಧ್ವನಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಹೇಳಿ.',
    voiceError: 'ಧ್ವನಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವಾಗ ಸಮಸ್ಯೆ ಉಂಟಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    micPermissionError: 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಬ್ರೌಸರ್ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    sidebarHelpTitle: 'ಸ್ವಲ್ಪ ಸಹಾಯ ಬೇಕೇ?',
    sidebarHelpDescription: 'ನಿಮ್ಮ ಧ್ವನಿ ಸಹಾಯಕ ಯಾವಾಗಲೂ ಸಿದ್ಧವಾಗಿದೆ.',
    sidebarTryVoice: 'ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ಪ್ರಯತ್ನಿಸಿ →',
    sidebarTestVoice: 'ಹಿಂದಿ ಧ್ವನಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ',
  },
  ml: {
    voiceTag: 'നിങ്ങളുടെ സ്മാർട്ട് കട സഹായി',
    trySaying: 'ഇങ്ങനെ പറഞ്ഞു നോക്കൂ:',
    voiceExample1: 'അരിയുടെ വില 90 രൂപയാക്കൂ',
    voiceExample2: 'രാഹുലിന് കിലോയ്ക്ക് 60 രൂപ നിരക്കിൽ 2 കിലോ അരി വിറ്റു',
    voiceExample3: 'ഇന്ന് 500 രൂപയുടെ വിൽപ്പന നടന്നു',
    voiceExample4: 'എന്റെ സ്റ്റോക്ക് കാണിക്കൂ',
    listening: 'കേൾക്കുന്നു...',
    tapToSpeak: 'സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക',
    canSpeak: 'ഹിന്ദി • ഹിംഗ്ലീഷ് • ഇംഗ്ലീഷ്',
    voiceHeadingStart: 'സംസാരിക്കൂ,',
    voiceHeadingHighlight: 'കട കൈകാര്യം ചെയ്യൂ.',
    greeting: 'നമസ്കാരം! ഇന്ന് നിങ്ങളുടെ കടയുടെ കണക്ക് തുടങ്ങാമോ?',
    listeningPrompt: 'കേൾക്കുന്നുണ്ട്... പറയൂ!',
    recordingFailed: 'ശബ്ദം റെക്കോർഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.',
    processingVoice: 'നിങ്ങളുടെ ശബ്ദം മനസ്സിലാക്കുന്നു...',
    notUnderstood: 'നിങ്ങളുടെ ശബ്ദം മനസ്സിലായില്ല. വീണ്ടും പറയൂ.',
    voiceError: 'ശബ്ദം പ്രോസസ്സ് ചെയ്യുന്നതിൽ പ്രശ്നമുണ്ടായി. വീണ്ടും ശ്രമിക്കുക.',
    micPermissionError: 'മൈക്രോഫോൺ അനുമതി ലഭിച്ചില്ല. ബ്രൗസർ അനുമതി പരിശോധിക്കുക.',
    sidebarHelpTitle: 'കുറച്ച് സഹായം വേണോ?',
    sidebarHelpDescription: 'നിങ്ങളുടെ വോയ്സ് അസിസ്റ്റന്റ് എപ്പോഴും തയ്യാറാണ്.',
    sidebarTryVoice: 'വോയ്സ് അസിസ്റ്റന്റ് പരീക്ഷിക്കുക →',
    sidebarTestVoice: 'ഹിന്ദി ശബ്ദം പരിശോധിക്കുക',
  },
}

const getSavedData = () => {
  if (!isSupabaseConfigured) return null

  try {
    const savedData = localStorage.getItem('dukaanVoiceData')
    return savedData ? JSON.parse(savedData) : null
  } catch {
    return null
  }
}

// Smart Product Synonyms
const productSynonyms = [
  ['rice', 'chawal', 'चावल'],
  ['sugar', 'cheeni', 'चीनी'],
  ['cooking oil', 'oil', 'tel', 'तेल'],
  ['milk', 'doodh', 'दूध'],
  ['wheat', 'gehu', 'गेहूं', 'गेहूँ'],
  ['potato', 'aloo', 'आलू'],
  ['onion', 'pyaz', 'pyaaz', 'प्याज'],
  ['tomato', 'tamatar', 'टमाटर'],
  ['peas', 'matar', 'मटर'],
  ['lentils', 'dal', 'दाल'],
]

// Smart Product Recognition
const findMatchingProduct = (text, inventory, learnedAliases = []) => {
  const normalizedText = text.toLowerCase().trim()

  // Exact and synonym matching
  const exactMatch = inventory.find((product) => {
    const productName = product.name.toLowerCase()

    const synonymGroup = productSynonyms.find((group) =>
      group.some((name) => name.toLowerCase() === productName)
    )

    const savedAliases = learnedAliases
      .filter((item) => item.productId === product.id)
      .map((item) => item.alias.toLowerCase())

    const aliases = [
      productName,
      ...(synonymGroup || []),
      ...savedAliases,
    ]

    return aliases.some((alias) =>
      normalizedText.includes(alias)
    )
  })

  if (exactMatch) return exactMatch

  // Fuzzy matching
  const searchableProducts = inventory.map((product) => {
    const productName = product.name.toLowerCase()

    const synonymGroup = productSynonyms.find((group) =>
      group.some((name) => name.toLowerCase() === productName)
    )

    const savedAliases = learnedAliases
      .filter((item) => item.productId === product.id)
      .map((item) => item.alias.toLowerCase())

    return {
      ...product,
      searchNames: [
        productName,
        ...(synonymGroup || []),
        ...savedAliases,
      ],
    }
  })

  const fuse = new Fuse(searchableProducts, {
    keys: ['searchNames'],
    threshold: 0.3,
    includeScore: true,
  })

  const commandWords = [
    'stock', 'kitna', 'bacha', 'hai', 'dikhao',
    'batao', 'price', 'rate', 'daam', 'kya',
    'kar', 'do', 'karo', 'badhao', 'badha',
    'add', 'delete', 'remove', 'mein', 'ka',
    'ki', 'ke', 'ko', 'rupaye', 'rupees',
    'kilo', 'kg', 'gram', 'litre', 'liter',
  ]

  const searchText = normalizedText
    .split(/\s+/)
    .filter((word) => !commandWords.includes(word))
    .join(' ')

  if (!searchText) return null
  const results = fuse.search(searchText)

  if (results.length > 0 && results[0].score <= 0.25) {
    return inventory.find(
      (product) => product.id === results[0].item.id
    )
  }

  return null
}

const speechLanguages = [
  { name: 'Hindi', code: 'hi-IN' },
  { name: 'English', code: 'en-IN' },
  { name: 'Bengali', code: 'bn-IN' },
  { name: 'Tamil', code: 'ta-IN' },
  { name: 'Telugu', code: 'te-IN' },
  { name: 'Marathi', code: 'mr-IN' },
  { name: 'Gujarati', code: 'gu-IN' },
  { name: 'Kannada', code: 'kn-IN' },
  { name: 'Malayalam', code: 'ml-IN' },
  { name: 'Punjabi', code: 'pa-IN' },
  { name: 'Urdu', code: 'ur-IN' },
]

const isRecordInDateFilter = (recordDate, filter) => {
  if (filter === 'all') return true
  if (!recordDate) return false

  const today = new Date()

  const getDateKey = (date) => {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')
  }

  let targetDate

  if (filter === 'today') {
    targetDate = getDateKey(today)
  } else if (filter === 'yesterday') {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    targetDate = getDateKey(yesterday)
  } else {
    targetDate = filter
  }

  let recordDateObject

  if (recordDate.includes('/')) {
    const [day, month, year] = recordDate.split('/')
    recordDateObject = new Date(year, month - 1, day)
  } else {
    recordDateObject = new Date(recordDate)
  }

  if (isNaN(recordDateObject.getTime())) return false

  return getDateKey(recordDateObject) === targetDate
}

const getCalendarDate = (filter) => {
  const date = new Date()

  if (filter === 'yesterday') {
    date.setDate(date.getDate() - 1)
  } else if (filter !== 'today' && filter !== 'all') {
    return filter
  } else if (filter === 'all') {
    return ''
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function App() {
  const [user, setUser] = useState(null)
  const shopName = user?.user_metadata?.shop_name || 'My Shop'

  const shopInitials = shopName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')
  const [authLoading, setAuthLoading] = useState(true)
  const [cloudDataUserId, setCloudDataUserId] = useState(null)
  const [showSidebarProfileMenu, setShowSidebarProfileMenu] = useState(false)
  const [showTopProfileMenu, setShowTopProfileMenu] = useState(false)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setAuthLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') return

      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const [activePage, setActivePage] = useState(() => {
    return localStorage.getItem('dukaanActivePage') || 'dashboard'
  })
  const [uiLanguage, setUiLanguage] = useState(() => {
    return localStorage.getItem('dukaanLanguage') || 'hi'
  })
  useEffect(() => {
    const languageMap = {
      Hindi: 'hi',
      English: 'en',
      Hinglish: 'hinglish',
      Bengali: 'bn',
      Tamil: 'ta',
      Telugu: 'te',
      Marathi: 'mr',
      Gujarati: 'gu',
      Punjabi: 'pa',
      Kannada: 'kn',
    }

    const savedLanguage = user?.user_metadata?.ui_language

    if (savedLanguage && languageMap[savedLanguage]) {
      setUiLanguage(languageMap[savedLanguage])
    }
  }, [user])
  const [dateFilter, setDateFilter] = useState('today')
  const [listening, setListening] = useState(false)
  const [speechLanguage, setSpeechLanguage] = useState('hi-IN')

  useEffect(() => {
    const languageMap = {
      hi: 'hi-IN',
      en: 'en-IN',
      hinglish: 'hi-IN',
      bn: 'bn-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      pa: 'pa-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
    }

    setSpeechLanguage(languageMap[uiLanguage] || 'hi-IN')
  }, [uiLanguage])
  const voiceText = voiceAssistantTranslations[uiLanguage] || voiceAssistantTranslations.en
  const t = translations[uiLanguage] || translations.en
  const [transcript, setTranscript] = useState('')
  const [message, setMessage] = useState(
    voiceAssistantTranslations[uiLanguage]?.greeting ||
    voiceAssistantTranslations.en.greeting
  )
  useEffect(() => {
    const greeting =
      voiceAssistantTranslations[uiLanguage]?.greeting ||
      voiceAssistantTranslations.en.greeting

    setMessage(greeting)
  }, [uiLanguage])
  const [sales, setSales] = useState(() => {
    const savedData = getSavedData()
    return savedData?.sales ?? 12850
  })
  const [transactions, setTransactions] = useState(() => {
    const savedData = getSavedData()
    const savedTransactions = savedData?.transactions ?? initialTransactions

    return savedTransactions.map((item) => {
      if (item.type === 'sale' && !item.date) {
        return {
          ...item,
          date: new Date().toISOString(),
        }
      }

      return item
    })
  })

  const [customerName, setCustomerName] = useState('')
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [unit, setUnit] = useState('kg')
  const [pricePerUnit, setPricePerUnit] = useState('')

  const [inventory, setInventory] = useState(() => {
    const savedData = getSavedData()

    return savedData?.inventory ?? [
      { id: 1, name: 'Rice', quantity: 50, unit: 'kg', price: 60 },
      { id: 2, name: 'Sugar', quantity: 30, unit: 'kg', price: 45 },
      { id: 3, name: 'Cooking Oil', quantity: 20, unit: 'litre', price: 140 },
      { id: 4, name: 'Milk', quantity: 5, unit: 'litre', price: 60 },
    ]
  })

  const [restockHistory, setRestockHistory] = useState(() => {
    const savedData = getSavedData()
    return savedData?.restockHistory ?? []
  })

  const [stockMovementHistory, setStockMovementHistory] = useState(() => {
    const savedData = getSavedData()
    return savedData?.stockMovementHistory ?? []
  })

  const [udhaarList, setUdhaarList] = useState(() => {
    const savedData = getSavedData()

    return savedData?.udhaarList ?? [
      {
        id: 1,
        customerName: 'Rahul Sharma',
        amount: 1500,
        paid: 500,
      },
      {
        id: 2,
        customerName: 'Amit Kumar',
        amount: 2000,
        paid: 0,
      },
    ]
  })
  const [udhaarCustomer, setUdhaarCustomer] = useState('')
  const [udhaarAmount, setUdhaarAmount] = useState('')
  const [paymentAmount, setPaymentAmount] = useState({})
  const [expenses, setExpenses] = useState(() => {
    const savedData = getSavedData()
    return savedData?.expenses ?? []
  })

  const [expenseTitle, setExpenseTitle] = useState('')
  const [expenseCategory, setExpenseCategory] = useState('Other')
  const [expenseAmount, setExpenseAmount] = useState('')
  const [expenseDescription, setExpenseDescription] = useState('')

  const [newProductName, setNewProductName] = useState('')
  const [productNameInput, setProductNameInput] = useState('')
  const [newProductQuantity, setNewProductQuantity] = useState('')
  const [newProductUnit, setNewProductUnit] = useState('kg')
  const [newProductPrice, setNewProductPrice] = useState('')
  const [editingProductId, setEditingProductId] = useState(null)
  const [searchProduct, setSearchProduct] = useState('')
  const [stockFilter, setStockFilter] = useState('all')
  const totalStockValue = inventory.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  )
  // Sales Analytics Calculations

  const today = new Date()

  const todaySales = transactions
    .filter((item) => {
      if (item.type !== 'sale' || !item.date) return false

      const saleDate = new Date(item.date)

      return saleDate.toDateString() === today.toDateString()
    })
    .reduce((total, item) => total + item.amount, 0)

  const weekStart = new Date()
  weekStart.setDate(today.getDate() - 6)
  weekStart.setHours(0, 0, 0, 0)

  const weeklySales = transactions
    .filter((item) => {
      if (item.type !== 'sale' || !item.date) return false

      const saleDate = new Date(item.date)

      return saleDate >= weekStart && saleDate <= today
    })
    .reduce((total, item) => total + item.amount, 0)

  const monthlySales = transactions
    .filter((item) => {
      if (item.type !== 'sale' || !item.date) return false

      const saleDate = new Date(item.date)

      return (
        saleDate.getMonth() === today.getMonth() &&
        saleDate.getFullYear() === today.getFullYear()
      )
    })
    .reduce((total, item) => total + item.amount, 0)
  // Sales Trend - Last 7 Days


  const salesTrend = Array.from({ length: 7 }, (_, index) => {
    const endDate = new Date()

    if (dateFilter === 'yesterday') {
      endDate.setDate(endDate.getDate() - 1)
    } else if (dateFilter !== 'today' && dateFilter !== 'all') {
      const [year, month, day] = dateFilter.split('-').map(Number)
      endDate.setFullYear(year, month - 1, day)
    }

    const date = new Date(endDate)
    date.setDate(endDate.getDate() - (6 - index))

    const total = transactions
      .filter((item) => {
        if (item.type !== 'sale' || !item.date) return false

        const saleDate = new Date(item.date)

        return saleDate.toDateString() === date.toDateString()
      })
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0)

    return {
      date: date.toISOString(),
      day: date.toLocaleDateString('en-IN', { weekday: 'short' }),
      amount: total,
    }
  })
  // Best Sales Day

  const bestSalesDay = salesTrend.reduce(
    (best, day) => day.amount > best.amount ? day : best,
    salesTrend[0]
  )
  // Expense Analytics

  const totalExpenses = expenses.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  )

  const todayExpenses = expenses.reduce(
    (total, item) =>
      item.date === today ? total + Number(item.amount || 0) : total,
    0
  )
  const netBusinessAmount =
    todaySales - todayExpenses
  const expenseByCategory = expenses.reduce((result, item) => {
    const category = item.category || 'Other'

    const existingCategory = result.find(
      (entry) => entry.category === category
    )

    if (existingCategory) {
      existingCategory.amount += item.amount
    } else {
      result.push({
        category,
        amount: item.amount,
      })
    }

    return result
  }, []).sort((a, b) => b.amount - a.amount)

  const highestExpense = expenses.reduce(
    (highest, item) =>
      item.amount > (highest?.amount || 0) ? item : highest,
    null
  )
  // Customer Analytics

  const topCustomers = transactions
    .filter((item) => item.type === 'sale' && item.name)
    .reduce((result, item) => {
      const existing = result.find(
        (customer) => customer.name === item.name
      )

      if (existing) {
        existing.amount += item.amount
      } else {
        result.push({
          name: item.name,
          amount: item.amount,
        })
      }

      return result
    }, [])
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)

  const udhaarLeaderboard = udhaarList
    .filter((item) => item.amount > item.paid)
    .map((item) => ({
      ...item,
      pending: item.amount - item.paid,
    }))
    .sort((a, b) => b.pending - a.pending)
    .slice(0, 5)

  const totalUdhaarRecovered = udhaarList.reduce(
    (total, item) => total + item.paid,
    0
  )

  const totalUdhaarPending = udhaarList.reduce(
    (total, item) => total + item.amount - item.paid,
    0
  )
  const [transliteratedTransactionNames, setTransliteratedTransactionNames] = useState({})
  const [translatedProductNames, setTranslatedProductNames] = useState({})
  const [translatedTransactionDetails, setTranslatedTransactionDetails] = useState({})

  // Smart Business Insights
  const getProductStockValue = (product) => {
    return product.quantity * product.price
  }

  // Inventory Analytics

  const topSellingProducts = transactions
    .filter((item) => item.type === 'sale' && item.productName)
    .reduce((result, item) => {
      const existingProduct = result.find(
        (product) => product.name === item.productName
      )

      if (existingProduct) {
        existingProduct.quantity += item.quantity
      } else {
        result.push({
          name: item.productName,
          quantity: item.quantity,
          unit: item.unit,
        })
      }

      return result
    }, [])
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5)

  const highestStockValueProducts = [...inventory]
    .sort(
      (a, b) =>
        getProductStockValue(b) - getProductStockValue(a)
    )
    .slice(0, 5)

  const lowStockProducts = inventory
    .filter((product) => product.quantity <= 5)
    .sort((a, b) => a.quantity - b.quantity)

  const totalStockMovements = stockMovementHistory.length

  const businessInsights = []

  if (lowStockProducts.length > 0) {
    businessInsights.push({
      id: 'stock',
      title: t.restockAlert,
      message: t.restockAlertMessage.replace(
        '{count}',
        lowStockProducts.length
      ),
      type: 'warning',
    })
  }

  if (udhaarLeaderboard.length > 0) {
    const customer = udhaarLeaderboard[0]

    businessInsights.push({
      id: 'udhaar',
      title: t.udhaarAlert,
      message: t.udhaarAlertMessage
        .replace(
          '{name}',
          transliteratedTransactionNames[customer.customerName] ||
          customer.customerName
        )
        .replace(
          '{amount}',
          customer.pending.toLocaleString('en-IN')
        ),
      type: 'warning',
    })
  }

  if (highestExpense) {
    businessInsights.push({
      id: 'expense',
      title: t.expenseInsight,
      message: t.expenseInsightMessage
        .replace(
          '{name}',
          transliteratedTransactionNames[highestExpense.title] ||
          highestExpense.title
        )
        .replace(
          '{amount}',
          highestExpense.amount.toLocaleString('en-IN')
        ),
      type: 'info',
    })
  }

  if (bestSalesDay && bestSalesDay.amount > 0) {
    businessInsights.push({
      id: 'sales',
      title: t.salesInsight,
      message: t.salesInsightMessage.replace(
        '{day}',
        t[String(bestSalesDay.day).slice(0, 3).toLowerCase()] ||
        bestSalesDay.day
      ),
      type: 'success',
    })
  }
  const [notification, setNotification] = useState('')
  const [learnedAliases, setLearnedAliases] = useState(
    () => getSavedData()?.learnedAliases ?? []
  )
  const recognitionRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  useEffect(() => {
    if (!user) {
      setCloudDataUserId(null)
      return
    }

    let isActive = true

    const loadUserData = async () => {
      const { data, error } = await supabase
        .from('dukaan_user_data')
        .select('data')
        .eq('user_id', user.id)
        .maybeSingle()

      if (!isActive) return

      if (error) {
        console.error('Cloud data loading error:', error)
        return
      }

      const saved = data?.data

      setInventory(saved?.inventory ?? [
        { id: 1, name: 'Rice', quantity: 50, unit: 'kg', price: 60 },
        { id: 2, name: 'Sugar', quantity: 30, unit: 'kg', price: 45 },
        { id: 3, name: 'Cooking Oil', quantity: 20, unit: 'litre', price: 140 },
        { id: 4, name: 'Milk', quantity: 5, unit: 'litre', price: 60 },
      ])

      setUdhaarList(saved?.udhaarList ?? [
        { id: 1, customerName: 'Rahul Sharma', amount: 1500, paid: 500 },
        { id: 2, customerName: 'Amit Kumar', amount: 2000, paid: 0 },
      ])

      setTransactions(saved?.transactions ?? initialTransactions)
      setSales(saved?.sales ?? 12850)
      console.log('SUPABASE SALES VALUE:', saved?.sales)
      setExpenses(saved?.expenses ?? [])
      setRestockHistory(saved?.restockHistory ?? [])
      setStockMovementHistory(saved?.stockMovementHistory ?? [])
      setLearnedAliases(saved?.learnedAliases ?? [])

      setCloudDataUserId(user.id)
    }

    loadUserData()

    return () => {
      isActive = false
    }
  }, [user])
  useEffect(() => {
    if (!user || cloudDataUserId !== user.id) return
    localStorage.setItem('dukaanVoiceData', JSON.stringify({
      inventory,
      udhaarList,
      transactions,
      sales,
      expenses,
      restockHistory,
      stockMovementHistory,
      learnedAliases,
    }))
  }, [inventory, udhaarList, transactions, sales, expenses, restockHistory, stockMovementHistory, learnedAliases, cloudDataUserId, user])

  useEffect(() => {
    if (!user || cloudDataUserId !== user.id) return

    const saveUserData = async () => {
      const { error } = await supabase
        .from('dukaan_user_data')
        .upsert({
          user_id: user.id,
          data: {
            inventory,
            udhaarList,
            transactions,
            sales,
            expenses,
            restockHistory,
            stockMovementHistory,
            learnedAliases,
          },
          updated_at: new Date().toISOString(),
        })

      if (error) {
        console.error('Cloud data saving error:', error)
      }
    }

    saveUserData()
  }, [
    user,
    cloudDataUserId,
    inventory,
    udhaarList,
    transactions,
    sales,
    expenses,
    restockHistory,
    stockMovementHistory,
    learnedAliases,
  ])

  useEffect(() => {
    localStorage.setItem('dukaanActivePage', activePage)
  }, [activePage])

  useEffect(() => {
    localStorage.setItem('dukaanLanguage', uiLanguage)
  }, [uiLanguage])



  const speak = async (text) => {
    try {
      if (speechLanguage === 'ur-IN') {
        console.warn('Urdu is not currently supported by Sarvam TTS.')
        return
      }

      // Stop previous audio
      if (window.currentTtsAudio) {
        window.currentTtsAudio.pause()
        window.currentTtsAudio.currentTime = 0
      }

      // Stop previous browser speech
      window.speechSynthesis.cancel()

      try {
        const response = await fetch('http://localhost:5000/api/tts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text,
            languageCode: speechLanguage,
          }),
        })

        const data = await response.json()

        if (!response.ok || !data.audio) {
          throw new Error(data.error || 'TTS failed')
        }

        // Play Sarvam female voice
        const audio = new Audio(
          `data:audio/mpeg;base64,${data.audio}`
        )

        window.currentTtsAudio = audio
        await audio.play()

      } catch (sarvamError) {
        console.warn('Sarvam TTS failed. Using browser voice:', sarvamError)

        // Chrome built-in voice fallback
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = speechLanguage
        utterance.rate = 0.95

        window.speechSynthesis.speak(utterance)
      }

    } catch (error) {
      console.error('Voice error:', error)
    }
  }

  const transliterateName = async (name) => {
    if (!name || !name.trim()) return name

    const languageMap = {
      hi: 'hi-IN',
      bn: 'bn-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      pa: 'pa-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
    }

    const targetLanguage = languageMap[uiLanguage]

    // English aur Hinglish mein original naam hi rakho
    if (!targetLanguage) return name

    try {
      const response = await fetch('http://localhost:5000/api/transliterate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: name,
          targetLanguage,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Transliteration failed')
      }

      return data.transliteratedText || name
    } catch (error) {
      console.error('Name transliteration error:', error)
      return name
    }
  }

  const translateProductName = async (name) => {
    if (!name || !name.trim()) return name

    const languageMap = {
      hi: 'hi-IN',
      bn: 'bn-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      pa: 'pa-IN',
      kn: 'kn-IN',
      ml: 'ml-IN',
      ur: 'ur-IN',
    }

    const targetLanguage = languageMap[uiLanguage]

    if (!targetLanguage) return name

    try {
      const response = await fetch('http://localhost:5000/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: name,
          targetLanguage,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Product translation failed')
      }

      return data.translatedText || name
    } catch (error) {
      console.error('Product translation error:', error)
      return name
    }
  }

  useEffect(() => {
    let cancelled = false

    const updateProductNames = async () => {
      if (uiLanguage === 'en' || uiLanguage === 'hinglish') {
        setTranslatedProductNames({})
        return
      }

      const names = [
        ...new Set([
          ...inventory
            .map((product) => product.name)
            .filter(Boolean),

          ...topSellingProducts
            .map((product) => product.name)
            .filter(Boolean),
        ]),
      ]

      const results = await Promise.all(
        names.map(async (name) => [
          name,
          await translateProductName(name),
        ])
      )

      if (!cancelled) {
        setTranslatedProductNames(Object.fromEntries(results))
      }
    }

    updateProductNames()

    return () => {
      cancelled = true
    }
  }, [inventory, uiLanguage])

  useEffect(() => {
    let cancelled = false

    const updateTransactionText = async () => {
      if (uiLanguage === 'en' || uiLanguage === 'hinglish') {
        setTransliteratedTransactionNames({})
        setTranslatedTransactionDetails({})
        return
      }

      const names = [
        ...new Set([
          ...transactions
            .map((transaction) => transaction.name)
            .filter(Boolean),

          ...udhaarList
            .map((item) => item.customerName)
            .filter(Boolean),

          ...expenses
            .map((expense) => expense.title)
            .filter(Boolean),
        ]),
      ]

      const details = [
        ...new Set([
          ...transactions
            .map((transaction) => transaction.detail)
            .filter(Boolean),

          ...expenses
            .map((expense) => expense.description)
            .filter(Boolean),
        ]),
      ]

      const nameResults = await Promise.all(
        names.map(async (name) => [
          name,
          await transliterateName(name),
        ])
      )

      const detailResults = await Promise.all(
        details.map(async (detail) => {
          try {
            const languageMap = {
              hi: 'hi-IN',
              bn: 'bn-IN',
              ta: 'ta-IN',
              te: 'te-IN',
              mr: 'mr-IN',
              gu: 'gu-IN',
              pa: 'pa-IN',
              kn: 'kn-IN',
              ml: 'ml-IN',
            }

            const targetLanguage = languageMap[uiLanguage]

            const response = await fetch('http://localhost:5000/api/translate', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                text: detail,
                targetLanguage,
              }),
            })

            const data = await response.json()

            if (!response.ok) {
              throw new Error(data.error || 'Translation failed')
            }

            return [detail, data.translatedText || detail]
          } catch (error) {
            console.error('Transaction detail translation error:', error)
            return [detail, detail]
          }
        })
      )

      if (!cancelled) {
        setTransliteratedTransactionNames(
          Object.fromEntries(nameResults)
        )
        setTranslatedTransactionDetails(
          Object.fromEntries(detailResults)
        )
      }
    }

    updateTransactionText()

    return () => {
      cancelled = true
    }
  }, [transactions, udhaarList, expenses, uiLanguage])

  const showNotification = (text) => {
    setNotification(text)
    window.setTimeout(() => setNotification(''), 3500)
  }

  // Record Sale


  const addSale = (e) => {
    e.preventDefault()

    const qty = Number(quantity)
    const price = Number(pricePerUnit)
    const amount = qty * price

    if (
      !customerName.trim() ||
      !productName.trim() ||
      !Number.isFinite(qty) ||
      !Number.isFinite(price) ||
      qty <= 0 ||
      price <= 0
    ) {
      return
    }

    const product = inventory.find(
      (item) =>
        item.name.toLowerCase() === productName.trim().toLowerCase() &&
        item.unit === unit
    )

    if (!product) {
      showNotification('Product inventory mein nahi mila. Product name aur unit check karein.')
      return
    }

    if (product.quantity < qty) {
      showNotification(`Insufficient stock! Available: ${product.quantity} ${product.unit}`)
      return
    }

    const newSale = {
      id: Date.now(),
      name: customerName.trim(),
      productName: productName.trim(),
      detail: `${productName.trim()} • ${qty} ${unit} × ₹${price}`,
      amount,
      quantity: qty,
      unit,
      pricePerUnit: price,
      date: new Date().toISOString(),
      time: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      type: 'sale',
    }

    setInventory((previous) =>
      previous.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - qty }
          : item
      )
    )

    setStockMovementHistory((previous) => [
      {
        id: Date.now(),
        productName: product.name,
        type: 'sale',
        quantity: qty,
        unit: product.unit,
        date: new Date().toLocaleString('en-IN'),
      },
      ...previous,
    ])

    setSales((previous) => previous + amount)
    setTransactions((previous) => [newSale, ...previous])

    setCustomerName('')
    setProductName('')
    setQuantity('1')
    setPricePerUnit('')

    showNotification('Sale recorded! Inventory stock updated.')
  }


  // Add Inventory Product

  const addProduct = (e) => {
    e.preventDefault()

    const qty = Number(newProductQuantity)
    const price = Number(newProductPrice)

    if (
      !(editingProductId !== null ? productNameInput : newProductName).trim() ||
      !Number.isFinite(qty) ||
      !Number.isFinite(price) ||
      qty <= 0 ||
      price <= 0
    ) {
      return
    }

    if (editingProductId !== null) {
      setInventory((previous) =>
        previous.map((product) =>
          product.id === editingProductId
            ? {
              ...product,
              name: productNameInput.trim() === (translatedProductNames[product.name] || product.name)
                ? product.name
                : productNameInput.trim(),
              quantity: qty,
              unit: newProductUnit,
              price,
            }
            : product
        )
      )

      showNotification(t.productUpdatedSuccessfully)
    } else {
      const newProduct = {
        id: Date.now(),
        name: newProductName.trim(),
        quantity: qty,
        unit: newProductUnit,
        price,
      }

      setInventory((previous) => [...previous, newProduct])

      showNotification(t.productAddedSuccessfully)
    }

    setNewProductName('')
    setProductNameInput('')
    setNewProductQuantity('')
    setNewProductUnit('kg')
    setNewProductPrice('')
    setEditingProductId(null)
  }

  const editProduct = (product) => {
    setEditingProductId(product.id)
    setNewProductName(product.name)
    setProductNameInput(
      translatedProductNames[product.name] || product.name
    )
    setNewProductQuantity(String(product.quantity))
    setNewProductUnit(product.unit)
    setNewProductPrice(String(product.price))
  }

  const restockProduct = (id, addedQuantity) => {
    const qty = Number(addedQuantity)

    if (!Number.isFinite(qty) || qty <= 0) {
      showNotification(t.invalidRestockQuantity)
      return
    }

    const product = inventory.find((item) => item.id === id)

    if (!product) {
      showNotification(t.restockProductNotFound)
      return
    }

    setInventory((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + qty }
          : item
      )
    )

    setStockMovementHistory((previous) => [
      {
        id: Date.now(),
        productName: product.name,
        type: 'restock',
        quantity: qty,
        unit: product.unit,
        date: new Date().toLocaleString('en-IN'),
      },
      ...previous,
    ])

    const newRecord = {
      id: Date.now(),
      productName: product.name,
      quantity: qty,
      unit: product.unit,
      date: new Date().toLocaleString('en-IN'),
    }

    setRestockHistory((previous) => [newRecord, ...previous])

    showNotification(t.stockUpdatedSuccessfully)
  }

  const exportInventory = () => {
    const headers = ['Product Name', 'Quantity', 'Unit', 'Price', 'Stock Value']

    const rows = inventory.map((product) => [
      product.name,
      product.quantity,
      product.unit,
      product.price,
      product.quantity * product.price,
    ])

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n')

    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'dukaan-inventory.csv'
    link.click()

    URL.revokeObjectURL(url)

    showNotification(t.inventoryExportedSuccessfully)
  }

  const exportLowStock = () => {
    const lowStockProducts = inventory.filter(
      (product) => product.quantity <= 5
    )

    if (lowStockProducts.length === 0) {
      showNotification(t.noLowStockProductsFound)
      return
    }

    const headers = ['Product Name', 'Quantity', 'Unit', 'Price', 'Stock Value']

    const rows = lowStockProducts.map((product) => [
      product.name,
      product.quantity,
      product.unit,
      product.price,
      product.quantity * product.price,
    ])

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n')

    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'dukaan-low-stock-report.csv'
    link.click()

    URL.revokeObjectURL(url)

    showNotification(t.lowStockReportExportedSuccessfully)
  }

  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(t.confirmDeleteProduct)

    if (!confirmDelete) {
      return
    }

    setInventory((previous) =>
      previous.filter((product) => product.id !== id)
    )

    showNotification(t.productDeletedSuccessfully)
  }

  const addUdhaar = (e) => {
    e.preventDefault()

    const amount = Number(udhaarAmount)

    if (
      !udhaarCustomer.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return
    }

    const newUdhaar = {
      id: Date.now(),
      customerName: udhaarCustomer.trim(),
      amount,
      paid: 0,
    }

    setUdhaarList((previous) => [...previous, newUdhaar])

    setUdhaarCustomer('')
    setUdhaarAmount('')

    showNotification(t.udhaarAddedSuccessfully)
  }

  const addExpense = (e) => {
    e.preventDefault()

    const amount = Number(expenseAmount)

    if (
      !expenseTitle.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      showNotification(t.invalidExpenseDetails)
      return
    }

    const newExpense = {
      id: Date.now(),
      title: expenseTitle.trim(),
      category: expenseCategory,
      amount,
      description: expenseDescription.trim(),
      date: new Date().toLocaleDateString('en-IN'),
    }

    setExpenses((previous) => [newExpense, ...previous])

    setExpenseTitle('')
    setExpenseCategory('Other')
    setExpenseAmount('')
    setExpenseDescription('')

    showNotification(t.expenseRecordedSuccessfully)
  }

  const receivePayment = (id) => {
    const amount = Number(paymentAmount[id])

    const customer = udhaarList.find((item) => item.id === id)

    if (
      !customer ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      showNotification(t.invalidPaymentAmount)
      return
    }

    const pending = customer.amount - customer.paid

    if (amount > pending) {
      const response = t.maximumPayment.replace(
        '{amount}',
        pending.toLocaleString('en-IN')
      )

      setMessage(response)
      speak(response)
      showNotification(response)
      return
    }

    setUdhaarList((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, paid: item.paid + amount }
          : item
      )
    )

    setPaymentAmount((previous) => ({
      ...previous,
      [id]: '',
    }))
    const customerNameHindi =
      transliteratedTransactionNames[customer.customerName] ||
      customer.customerName
    const response = t.paymentReceived
      .replace('{name}', customerNameHindi)
      .replace('{amount}', amount.toLocaleString('en-IN'))

    setMessage(response)
    speak(response)
    showNotification(response)

  }

  const getVoiceResponse = (response, language = speechLanguage) => {
    const hindiResponses = {
      'Customer ya payment amount samajh nahi aaya.':
        'ग्राहक का नाम या भुगतान की राशि समझ नहीं आई।',
    }

    if (language === 'hi-IN') {
      return hindiResponses[response] || response
    }

    return response
  }


  const sendVoiceResponse = async (response) => {
    const targetLanguage = speechLanguage

    try {
      const result = await fetch('http://localhost:5000/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: response,
          targetLanguage,
        }),
      })

      const data = await result.json()

      if (!result.ok || !data.translatedText) {
        throw new Error(data.error || 'Translation failed')
      }

      setMessage(data.translatedText)
      speak(data.translatedText)
    } catch (error) {
      console.error('Voice translation error:', error)
      setMessage(response)
      speak(response)
    }
  }

  const processCommand = (command, languageCode = 'unknown') => {
    const text = command.toLowerCase().trim()
    const isHindi = speechLanguage === 'hi-IN'

    // Send all voice responses through translation
    const setMessage = (response) => {
      sendVoiceResponse(response)
    }
    // Prevent duplicate, untranslated speech
    const speak = () => { }

    if (
      text.includes('udhaar') ||
      text.includes('credit') ||
      text.includes('उधार') ||
      text.includes('wapas') ||
      text.includes('jama') ||
      text.includes('payment') ||
      text.includes('वापस') ||
      text.includes('जमा')
    ) {

      const isRecoveryCommand =
        text.includes('wapas') ||
        text.includes('jama') ||
        text.includes('paid') ||
        text.includes('वापस') ||
        text.includes('जमा')

      if (isRecoveryCommand) {
        const amountMatch =
          text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
          text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

        const amount = amountMatch ? Number(amountMatch[1]) : 0

        const customerMatch = text.match(/(.+?)\s+(?:ne|ने)/iu)

        const customerName = customerMatch
          ? customerMatch[1].trim()
          : ''

        const customer = udhaarList.find(
          (item) =>
            item.customerName.toLowerCase() === customerName.toLowerCase()
        )

        if (!customer || amount <= 0 || !Number.isFinite(amount)) {
          const response = getVoiceResponse(
            'Customer ya payment amount samajh nahi aaya.'
          )
          setMessage(response)
          speak(response)
          return
        }

        const pending = customer.amount - customer.paid

        if (amount > pending) {
          const response = isHindi
            ? `अधिकतम ${pending} रुपये का ही भुगतान प्राप्त किया जा सकता है।`
            : `Maximum pending amount is ₹${pending}.`

          setMessage(response)
          speak(response)
          return
        }

        setUdhaarList((previous) =>
          previous.map((item) =>
            item.id === customer.id
              ? { ...item, paid: item.paid + amount }
              : item
          )
        )

        const response = isHindi
          ? `${customerName} से ${amount} रुपये का भुगतान सफलतापूर्वक प्राप्त हो गया।`
          : `${customerName} se ${amount} rupaye payment successfully recover ho gayi.`

        setMessage(response)
        speak(response)
        showNotification('Voice payment recovery successful!')
        return
      }

      const amountMatch =
        text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
        text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

      const amount = amountMatch ? Number(amountMatch[1]) : 0

      const customerMatch = text.match(/(.+?)\s+(?:ne|ने)/iu)

      const customerName = customerMatch
        ? customerMatch[1].trim()
        : ''
      console.log('New Udhaar Debug:', { text, amount, customerMatch, customerName })

      if (customerName && amount > 0 && Number.isFinite(amount)) {
        const newUdhaar = {
          id: Date.now(),
          customerName,
          amount,
          paid: 0,
        }

        setUdhaarList((previous) => [...previous, newUdhaar])

        const response = isHindi
          ? `${customerName} का ${amount} रुपये उधार सफलतापूर्वक दर्ज हो गया।`
          : `${customerName} ka ${amount} rupaye udhaar successfully record ho gaya.`

        setMessage(response)
        speak(response)
        showNotification('Voice udhaar recorded!')
        return
      }

      setActivePage('udhaar')
      const response = 'Udhaar section khol diya hai. Customer name aur amount batayein.'
      setMessage(response)
      speak(response)
      return
    }

    // Expense command
    if (
      text.includes('expense') ||
      text.includes('kharcha') ||
      text.includes('खर्च')
    ) {
      const expenseMatch =
        text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
        text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

      const amount = expenseMatch ? Number(expenseMatch[1]) : 0

      if (amount > 0 && Number.isFinite(amount)) {
        const newExpense = {
          id: Date.now(),
          title: 'Voice Expense',
          category: 'Other',
          amount,
          description: command,
          date: new Date().toLocaleDateString('en-IN'),
        }

        setExpenses((previous) => [newExpense, ...previous])

        const response = isHindi
          ? `${amount} रुपये का खर्च सफलतापूर्वक दर्ज हो गया।`
          : `${amount} rupaye ka expense successfully record ho gaya.`

        setMessage(response)
        speak(response)
        showNotification('Voice expense recorded!')
        return
      }

      setActivePage('expenses')
      const response = 'Aapka expenses section khol diya hai.'
      setMessage(response)
      speak(response)
      return
    }


    // Customer udhaar balance inquiry
    if (
      text.includes('balance') ||
      text.includes('pending') ||
      text.includes('kitna paisa') ||
      text.includes('udhaar batao') ||
      text.includes('बकाया')
    ) {
      const customerMatch = text.match(
        /(?:^|\s)([\p{L}]+)\s+(?:ka|ki|ko|का|की|को)(?:\s|$)/iu
      )

      const customerName = customerMatch
        ? customerMatch[1].trim()
        : ''

      if (customerName) {
        const customer = udhaarList.find(
          (item) =>
            item.customerName.toLowerCase().includes(customerName.toLowerCase())
        )

        if (customer) {
          const pending = customer.amount - customer.paid

          const response =
            pending > 0
              ? `${customer.customerName} ka ${pending} rupaye udhaar pending hai.`
              : `${customer.customerName} ka koi udhaar pending nahi hai.`

          setMessage(response)
          speak(response)
          return
        }

        const response = `${customerName} naam ka customer nahi mila.`
        setMessage(response)
        speak(response)
        return
      }

      const response = `Total pending udhaar ${totalUdhaarPending} rupaye hai.`
      setMessage(response)
      speak(response)
      return
    }

    // Daily Business Summary command
    if (
      text.includes('summary') ||
      text.includes('daily report') ||
      text.includes('business summary') ||
      text.includes('aaj ka hisaab') ||
      text.includes('aaj ka report')
    ) {
      const formatAmount = (amount) =>
        Number(amount || 0).toLocaleString('en-IN')

      const formattedSales = formatAmount(todaySales)
      const formattedExpenses = formatAmount(todayExpenses)
      const formattedRecovered = formatAmount(totalUdhaarRecovered)
      const formattedPending = formatAmount(totalUdhaarPending)
      const formattedNet = formatAmount(netBusinessAmount)
      const response = `
  Aaj ki total sale ${formattedSales} rupaye hai.
  Aaj ka total kharcha ${formattedExpenses} rupaye hai.
  Total payment recovered ${formattedRecovered} rupaye hai.
  Total pending udhaar ${formattedPending} rupaye hai.
  Aaj ka net business amount ${formattedNet} rupaye hai.
`

      setMessage(response)
      speak(response)
      return
    }

    // Voice Product Search command
    if (
      text.includes('stock kitna') ||
      text.includes('kitna stock') ||
      text.includes('kitna bacha') ||
      text.includes('price batao') ||
      text.includes('rate batao') ||
      text.includes('daam batao') ||
      text.includes('price kya hai') ||
      text.includes('rate kya hai')
    ) {
      const product = findMatchingProduct(text, inventory, learnedAliases)

      if (product) {
        const response = `${product.name} ka available stock ${product.quantity} ${product.unit} hai aur price ${product.price} rupaye per ${product.unit} hai.`

        setMessage(response)
        speak(response)
        return
      }

      const response = 'Product nahi mila. Kripya product ka naam dobara boliye.'
      setMessage(response)
      speak(response)
      return
    }

    // Voice Edit Product Price command
    if (
      (text.includes('price') || text.includes('rate') || text.includes('daam')) &&
      (
        text.includes('kar do') ||
        text.includes('set karo') ||
        text.includes('change karo') ||
        text.includes('badal do')
      )
    ) {
      const priceMatch =
        text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
        text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

      const product = findMatchingProduct(text, inventory, learnedAliases)

      if (!product || !priceMatch) {
        const response =
          'Product ka naam aur naya price dono batayein.'
        setMessage(response)
        speak(response)
        return
      }

      const newPrice = Number(priceMatch[1])

      if (newPrice <= 0) {
        const response = 'Price zero se zyada hona chahiye.'
        setMessage(response)
        speak(response)
        return
      }

      setInventory((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? { ...item, price: newPrice }
            : item
        )
      )

      const response =
        `${product.name} ka naya price ${newPrice} rupaye per ${product.unit} set kar diya gaya hai.`

      setMessage(response)
      speak(response)
      showNotification('Product price updated successfully!')
      return
    }

    // Voice Restock command
    if (
      text.includes('stock badhao') ||
      text.includes('stock badha do') ||
      text.includes('stock mein add') ||
      text.includes('restock') ||
      text.includes('quantity badhao')
    ) {
      const quantityMatch = text.match(
        /(\d+(?:\.\d+)?)\s*(kg|kilo|kilogram|g|gram|litre|liter|ml|piece|pieces|packet|packets|dozen)\b/i
      )

      const product = findMatchingProduct(text, inventory, learnedAliases)

      if (!product || !quantityMatch) {
        const response =
          'Product ka naam aur kitna stock badhana hai, dono batayein.'
        setMessage(response)
        speak(response)
        return
      }

      const quantity = Number(quantityMatch[1])

      if (quantity <= 0) {
        const response = 'Stock quantity zero se zyada honi chahiye.'
        setMessage(response)
        speak(response)
        return
      }

      const unitMap = {
        kg: 'kg',
        kilo: 'kg',
        kilogram: 'kg',
        g: 'g',
        gram: 'g',
        litre: 'litre',
        liter: 'litre',
        ml: 'ml',
        piece: 'piece',
        pieces: 'piece',
        packet: 'packet',
        packets: 'packet',
        dozen: 'dozen',
      }

      const requestedUnit = unitMap[quantityMatch[2].toLowerCase()]

      if (requestedUnit !== product.unit) {
        const response =
          `${product.name} ka unit ${product.unit} hai. Kripya isi unit mein quantity batayein.`
        setMessage(response)
        speak(response)
        return
      }

      setInventory((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: Number(item.quantity) + quantity,
            }
            : item
        )
      )

      const response =
        `${product.name} ka stock ${quantity} ${product.unit} se badha diya gaya hai.`

      setMessage(response)
      speak(response)
      showNotification('Stock successfully updated!')
      return
    }

    // Voice Delete Product command
    if (
      text.includes('delete') ||
      text.includes('remove') ||
      text.includes('hata do') ||
      text.includes('hatao') ||
      text.includes('delete karo') ||
      text.includes('हटा दो')
    ) {
      const product = findMatchingProduct(text, inventory, learnedAliases)

      if (!product) {
        const response = 'Delete karne ke liye product nahi mila.'
        setMessage(response)
        speak(response)
        return
      }

      setInventory((previous) =>
        previous.filter((item) => item.id !== product.id)
      )

      const response = `${product.name} inventory se successfully delete ho gaya.`
      setMessage(response)
      speak(response)
      showNotification('Product deleted successfully!')
      return
    }

    // Voice Add Product command
    if (
      text.includes('add product') ||
      text.includes('product add') ||
      text.includes('stock add') ||
      text.includes('add stock') ||
      text.includes('add karo') ||
      text.includes('add kar do') ||
      text.includes('जोड़ दो')
    ) {
      const quantityMatch = text.match(
        /(\d+(?:\.\d+)?)\s*(kg|kilo|kilogram|g|gram|litre|liter|ml|piece|pieces|packet|packets|dozen)\b/i
      )

      const priceMatch =
        text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
        text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

      if (!quantityMatch || !priceMatch) {
        const response =
          'Product name, quantity aur price boliye. Example: Chawal 20 kilo 50 rupaye kilo add karo.'

        setMessage(response)
        speak(response)
        return
      }

      const quantity = Number(quantityMatch[1])
      const price = Number(priceMatch[1])

      const unitText = quantityMatch[2].toLowerCase()

      const unitMap = {
        kg: 'kg',
        kilo: 'kg',
        kilogram: 'kg',
        g: 'g',
        gram: 'g',
        litre: 'litre',
        liter: 'litre',
        ml: 'ml',
        piece: 'piece',
        pieces: 'piece',
        packet: 'packet',
        packets: 'packet',
        dozen: 'dozen',
      }

      const unit = unitMap[unitText]

      const productName = text
        .replace(quantityMatch[0], '')
        .replace(priceMatch[0], '')
        .replace(/\b(?:kg|kilo|kilogram|g|gram|litre|liter|ml|piece|pieces|packet|packets|dozen|rupaye|rupees|add|product|stock|karo|kar|do|jod|inventory|mein)\b/gi, '')
        .replace(/₹|रुपये|रुपए/gi, '')
        .replace(/\s+/g, ' ')
        .trim()

      if (!productName || quantity <= 0 || price <= 0) {
        const response = 'Product details sahi se samajh nahi aaye.'
        setMessage(response)
        speak(response)
        return
      }

      const existingProduct = findMatchingProduct(
        productName,
        inventory,
        learnedAliases
      )

      let response = ''

      if (existingProduct) {
        setInventory((previous) =>
          previous.map((item) =>
            item.id === existingProduct.id
              ? {
                ...item,
                quantity: Number(item.quantity) + quantity,
                price,
              }
              : item
          )
        )

        response = `${existingProduct.name} ka stock ${quantity} ${unit} se badha diya gaya hai.`
      } else {
        const newProduct = {
          id: Date.now(),
          name: productName.charAt(0).toUpperCase() + productName.slice(1),
          quantity,
          unit,
          price,
        }

        setInventory((previous) => [...previous, newProduct])

        response = `${newProduct.name} successfully inventory mein add ho gaya.`
      }

      setMessage(response)
      speak(response)
      showNotification('Voice product added successfully!')
      return
    }

    // Low Stock Alert command
    if (
      text.includes('low stock') ||
      text.includes('stock kam') ||
      text.includes('restock') ||
      text.includes('stock alert')
    ) {
      const lowStockProducts = inventory.filter(
        (item) => Number(item.quantity) <= Number(item.minStock || 5)
      )

      if (lowStockProducts.length > 0) {
        const productDetails = lowStockProducts
          .map((item) => `${item.name}: ${item.quantity} available`)
          .join('. ')

        const response = `Aapki dukaan mein ${lowStockProducts.length} products ka stock kam hai. ${productDetails}`

        setMessage(response)
        speak(response)
        return
      }

      const response = 'Aapki dukaan mein filhaal koi low stock product nahi hai.'
      setMessage(response)
      speak(response)
      return
    }
    if (
      text.includes('stock') ||
      text.includes('inventory') ||
      text.includes('samaan') ||
      text.includes('स्टॉक')
    ) {
      setActivePage('inventory')
      const response = 'Aapka inventory section khol diya hai.'
      setMessage(response)
      speak(response)
      return
    }

    // Reports command
    if (
      text.includes('report') ||
      text.includes('hisab') ||
      text.includes('हिसाब')
    ) {
      setActivePage('reports')
      const response = `Aaj ki total recorded sale ${sales} rupaye hai.`
      setMessage(response)
      speak(response)
      return
    }

    // Sale command
    if (
      text.includes('sale') ||
      text.includes('bikri') ||
      text.includes('becha') ||
      text.includes('बेचा') ||
      text.includes('बिक्री')
    ) {
      const productAliases = {
        rice: ['rice', 'chawal', 'चावल'],
        sugar: ['sugar', 'cheeni', 'चीनी'],
        'cooking oil': ['cooking oil', 'oil', 'tel', 'तेल'],
        milk: ['milk', 'doodh', 'दूध'],
      }

      // Find product
      const product = inventory.find((item) => {
        const aliases =
          productAliases[item.name.toLowerCase()] || [
            item.name.toLowerCase(),
          ]

        return aliases.some((alias) => text.includes(alias))
      })


      if (!product) {
        // Check amount for general sale
        const generalSaleMatch =
          text.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) ||
          text.match(/(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)/i)

        const generalSaleAmount = generalSaleMatch
          ? Number(generalSaleMatch[1])
          : 0

        if (generalSaleAmount > 0 && Number.isFinite(generalSaleAmount)) {
          const newSale = {
            id: Date.now(),
            name: 'Walk-in Customer',
            productName: 'General Sale',
            detail: 'General sale (product details not provided)',
            amount: generalSaleAmount,
            date: new Date().toISOString(),
            time: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            type: 'sale',
            saleType: 'general',
          }

          setSales((previous) => previous + generalSaleAmount)

          setTransactions((previous) => [
            newSale,
            ...previous,
          ])

          const response = isHindi
            ? `${generalSaleAmount} रुपये की सामान्य बिक्री सफलतापूर्वक दर्ज हो गई। इन्वेंटरी का स्टॉक अपडेट नहीं हुआ।`
            : `General sale of ${generalSaleAmount} rupaye successfully record ho gayi. Inventory stock update nahi hua.`

          setMessage(response)
          speak(response)

          showNotification('General sale recorded! Inventory unchanged.')
          return
        }

        const response = 'Product samajh nahi aaya. Dobara boliye.'
        setMessage(response)
        speak(response)
        return
      }


      // Find customer name
      const customerMatch = text.match(
        /(?:^|\s)([\p{L}]+)\s+(?:ko|को)(?:\s|$)/iu
      )

      const customerName = customerMatch
        ? customerMatch[1].trim()
        : 'Walk-in Customer'

      // Find quantity and unit
      const quantityMatch = text.match(
        /(\d+(?:\.\d+)?)\s*(kg|kilo|kilogram|litre|liter|लीटर|किलो)/i
      )

      // Find price
      const priceMatch =
        text.match(/(?:₹|rs\.?)\s*(\d+(?:\.\d+)?)/i) ||
        text.match(
          /(\d+(?:\.\d+)?)\s*(?:rupaye|rupees|रुपये|रुपए)(?:\s*(?:per|प्रति)?\s*(?:kg|kilo|kilogram|litre|liter|किलो|लीटर))?/i
        )

      const quantity = quantityMatch
        ? Number(quantityMatch[1])
        : 0

      const pricePerUnit = priceMatch
        ? Number(priceMatch[1])
        : Number(product.price)

      const requestedUnit = quantityMatch
        ? quantityMatch[2].toLowerCase()
        : product.unit.toLowerCase()

      const normalizedUnit = [
        'kg',
        'kilo',
        'kilogram',
        'किलो',
      ].includes(requestedUnit)
        ? 'kg'
        : 'litre'

      const productUnit = product.unit.toLowerCase()

      // Validate quantity and price
      if (
        !quantityMatch ||
        quantity <= 0 ||
        !Number.isFinite(quantity) ||
        !Number.isFinite(pricePerUnit) ||
        pricePerUnit <= 0
      ) {
        const response = 'Quantity ya price sahi se samajh nahi aaya.'
        setMessage(response)
        speak(response)
        return
      }

      // Validate unit
      const compatibleUnits = {
        kg: ['kg', 'kilo', 'kilogram', 'किलो'],
        litre: ['litre', 'liter', 'लीटर'],
      }

      if (
        !compatibleUnits[normalizedUnit]?.includes(productUnit)
      ) {
        const response = `Is product ki unit ${product.unit} hai. Sahi unit mein command boliye.`
        setMessage(response)
        speak(response)
        return
      }

      // Check available stock
      if (product.quantity < quantity) {
        const response = `Insufficient stock. Available ${product.quantity} ${product.unit} hai.`
        setMessage(response)
        speak(response)
        return
      }

      // Calculate total amount
      const amount = quantity * pricePerUnit

      // Create sale transaction
      const newSale = {
        id: Date.now(),
        name: customerName,
        productName: product.name,
        detail: `${product.name} • ${quantity} ${product.unit} × ₹${pricePerUnit}`,
        amount,
        quantity,
        unit: product.unit,
        pricePerUnit,
        date: new Date().toISOString(),
        time: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        type: 'sale',
      }

      // Deduct sold quantity from inventory
      setInventory((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: item.quantity - quantity,
            }
            : item
        )
      )

      // Update stock movement history
      setStockMovementHistory((previous) => [
        {
          id: Date.now(),
          productName: product.name,
          type: 'sale',
          quantity,
          unit: product.unit,
          date: new Date().toISOString(),
        },
        ...previous,
      ])

      // Update total sales
      setSales((previous) => previous + amount)

      // Save transaction
      setTransactions((previous) => [
        newSale,
        ...previous,
      ])

      // Confirmation
      const response = isHindi
        ? `${customerName} के लिए ${product.name} की ${quantity} ${product.unit} बिक्री दर्ज हो गई। कुल राशि ${amount} रुपये है।`
        : `${customerName} ke liye ${product.name} ki ${quantity} ${product.unit} sale record ho gayi. Total amount ${amount} rupaye hai.`

      setMessage(response)
      speak(response)

      showNotification('Voice sale recorded! Inventory stock updated.')

      return
    }

    // Unknown command
    const response =
      'Maaf kijiye, main command samajh nahi paaya. Dobara boliye.'

    setMessage(response)
    speak(response)
  }

  const startListening = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      showNotification('Microphone recording ke liye Chrome browser use karein.')
      return
    }

    if (listening) {
      mediaRecorderRef.current?.stop()
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

      audioChunksRef.current = []

      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstart = () => {
        setListening(true)
        setTranscript('')
        setMessage(voiceText.listeningPrompt)
      }

      mediaRecorder.onstop = async () => {
        setListening(false)

        const audioBlob = new Blob(audioChunksRef.current, {
          type: mediaRecorder.mimeType || 'audio/webm',
        })

        stream.getTracks().forEach((track) => track.stop())

        if (!audioBlob.size) {
          setMessage(voiceText.recordingFailed)
          return
        }

        try {
          setMessage(voiceText.processingVoice)

          const formData = new FormData()
          formData.append('audio', audioBlob, 'recording.webm')

          const response = await fetch('http://localhost:5000/api/transcribe', {
            method: 'POST',
            body: formData,
          })

          const data = await response.json()

          if (!response.ok) {
            throw new Error(data.error || 'Transcription failed.')
          }

          const finalText = data.transcript?.trim()

          if (finalText) {
            setTranscript(finalText)
            processCommand(finalText)
          } else {
            setMessage(voiceText.notUnderstood)
          }
        } catch (error) {
          console.error('Sarvam transcription error:', error)
          setMessage(voiceText.voiceError)
        }
      }

      mediaRecorder.start()
    } catch (error) {
      console.error('Microphone error:', error)
      setListening(false)
      setMessage(voiceText.micPermissionError)
    }
  }
  console.log('CURRENT SALES STATE:', sales)
  const pageTitle =
    navigation.find((item) => item.id === activePage)?.label || 'Dashboard'
  const greetingMap = {
    Hindi: 'नमस्ते',
    English: 'Welcome',
    Hinglish: 'Namaste',
    Bengali: 'স্বাগতম',
    Tamil: 'வரவேற்கிறோம்',
    Telugu: 'స్వాగతం',
    Marathi: 'स्वागत आहे',
    Gujarati: 'સ્વાગત છે',
    Punjabi: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    Kannada: 'ಸುಸ್ವಾಗತ',
    Malayalam: 'സ്വാഗതം',
  }

  if (authLoading || (user && cloudDataUserId !== user.id)) {
    return <div className="auth-container">Loading...</div>
  }

  if (!user && isSupabaseConfigured) {
    return <Auth onAuthSuccess={setUser} />
  }
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a
          className="brand"
          href="#home"
          onClick={() => setActivePage('dashboard')}
        >
          <span className="brand-mark">D</span>
          <span className="brand-name">
            Dukaan<span>Voice</span>
          </span>
        </a>

        <div className="store-profile">
          <div className="store-avatar">{shopInitials}</div>
          <div>
            <strong>{shopName}</strong>
            <span>My Business</span>
          </div>
          <span className="store-menu">•••</span>
        </div>

        <p className="nav-heading">MENU</p>

        <nav className="side-nav">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {translations[uiLanguage]?.[item.id] || item.label}
              {item.id === 'inventory' && (
                <span className="nav-alert">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">✦</span>
            <strong>{voiceText.sidebarHelpTitle}</strong>
            <p>{voiceText.sidebarHelpDescription}</p>
            <button onClick={() => startListening()}>
              {voiceText.sidebarTryVoice}
            </button>
          </div>

          <div className="sidebar-profile-wrapper">
            <button
              className="profile-link"
              onClick={() => {
                setShowSidebarProfileMenu(!showSidebarProfileMenu)
                setShowTopProfileMenu(false)
              }}
            >
              <span className="profile-avatar">
                {(user?.user_metadata?.full_name || 'User')
                  .split(' ')
                  .map((word) => word[0])
                  .join('')
                  .toUpperCase()}
              </span>
              <span>
                <strong>{user?.user_metadata?.full_name || 'User'}</strong>
                <small>Shop Owner</small>
              </span>
              <span className="store-menu">•••</span>
            </button>

            {showSidebarProfileMenu && (
              <div className="sidebar-profile-dropdown">
                <button onClick={() => setActivePage('settings')}>
                  Settings
                </button>

                <button
                  className="logout-btn"
                  onClick={async () => {
                    await supabase.auth.signOut()
                    setShowSidebarProfileMenu(false)
                  }}
                >
                  <span>↪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {pageTitle}</p>
            <h1>
              {activePage === 'dashboard'
                ? `${greetingMap[user?.user_metadata?.ui_language] || 'Welcome'}, ${user?.user_metadata?.full_name || 'there'}!`
                : activePage === 'sales'
                  ? t.sales
                  : activePage === 'inventory'
                    ? t.inventory
                    : activePage === 'udhaar'
                      ? t.udhaar
                      : activePage === 'expenses'
                        ? t.expenses
                        : activePage === 'reports'
                          ? t.reports
                          : pageTitle}
            </h1>
          </div>

          <div className="topbar-actions">
            <span className="today-label">
              ◷ &nbsp; {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </span>
            <button className="notification-btn" aria-label="Notifications">
              ♧<span></span>
            </button>
            <button
              className="top-avatar"
              onClick={() => {
                setShowTopProfileMenu(!showTopProfileMenu)
                setShowSidebarProfileMenu(false)
              }}
              aria-label="Open profile menu"
            >
              {(user?.user_metadata?.full_name || 'User')
                .split(' ')
                .map((word) => word[0])
                .join('')
                .toUpperCase()}
            </button>
            {showTopProfileMenu && (
              <div className="top-profile-dropdown">
                <div className="profile-dropdown-header">
                  <span className="profile-avatar">
                    {(user?.user_metadata?.full_name || 'User')
                      .split(' ')
                      .map((word) => word[0])
                      .join('')
                      .toUpperCase()}
                  </span>
                  <div>
                    <strong>{user?.user_metadata?.full_name || 'User'}</strong>
                    <small>{user.email}</small>
                  </div>
                </div>

                <button onClick={() => {
                  setActivePage('settings')
                  setShowTopProfileMenu(false)
                }}>
                  ⚙️ Settings
                </button>

                <button
                  className="logout-btn"
                  onClick={async () => {
                    await supabase.auth.signOut()
                    setShowTopProfileMenu(false)
                  }}
                >
                  ↪ Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {notification && (
          <div className="toast-message">{notification}</div>
        )}

        {/* SALES PAGE */}

        {activePage === 'sales' ? (
          <section className="sales-page">
            <div className="welcome-row">
              <div>
                <p className="eyebrow">{t.salesPageEyebrow}</p>
                <h2>{t.salesHeading}</h2>
                <p className="welcome-description">
                  {t.salesDescription}
                </p>
              </div>
            </div>

            <div className="panel sales-form-panel">
              <div className="panel-heading">
                <div>
                  <h3>{t.recordNewSale}</h3>
                  <p>{t.saleFormDescription}</p>
                </div>
              </div>

              <form className="sales-form" onSubmit={addSale}>
                <label>
                  {t.customerName}
                  <input
                    type="text"
                    placeholder={t.customerPlaceholder}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </label>

                <label>
                  {t.productName}
                  <select
                    value={productName}
                    onChange={(e) => {
                      const selectedProduct = inventory.find(
                        (product) => product.name === e.target.value
                      )

                      setProductName(e.target.value)

                      if (selectedProduct) {
                        setPricePerUnit(String(selectedProduct.price))
                        setUnit(selectedProduct.unit)
                      } else {
                        setPricePerUnit('')
                      }
                    }}
                    required
                  >
                    <option value="">{t.selectProduct}</option>
                    {inventory
                      .filter((product) => product.quantity > 0)
                      .map((product) => (
                        <option key={product.id} value={product.name}>
                          {translatedProductNames[product.name] || product.name} ({product.quantity} {product.unit} {t.available})
                        </option>
                      ))}
                  </select>
                </label>

                <label>
                  {t.quantity}
                  <input
                    type="number"
                    placeholder={t.enterQuantity}
                    min="0.01"
                    step="any"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </label>

                <label>
                  {t.unit}
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                  >
                    <option value="kg">Kilogram (kg)</option>
                    <option value="g">Gram (g)</option>
                    <option value="litre">Litre</option>
                    <option value="ml">Millilitre (ml)</option>
                    <option value="piece">Piece</option>
                    <option value="packet">Packet</option>
                    <option value="dozen">Dozen</option>
                  </select>
                </label>

                <label>
                  {t.pricePerUnit}
                  <input
                    type="number"
                    placeholder={t.enterPrice}
                    min="0.01"
                    step="any"
                    value={pricePerUnit}
                    onChange={(e) => setPricePerUnit(e.target.value)}
                    required
                  />
                </label>

                <div className="sale-total">
                  <span>{t.totalSaleAmount}</span>
                  <strong>
                    ₹
                    {(Number(quantity) * Number(pricePerUnit) || 0).toLocaleString(
                      'en-IN',
                      { maximumFractionDigits: 2 }
                    )}
                  </strong>
                </div>

                <button type="submit" className="sales-submit-btn">
                  + {t.recordSale}
                </button>
              </form>
            </div>

            <div className="panel transactions-panel">
              <div className="panel-heading">
                <div>
                  <h3>{t.allSales}</h3>
                  <p>{t.recentSalesRecords}</p>
                </div>
              </div>

              <div className="transaction-list">
                {transactions
                  .filter((item) => item.type === 'sale')
                  .map((transaction) => (
                    <div className="transaction-row" key={transaction.id}>
                      <div className="transaction-icon sale">↙</div>

                      <div className="transaction-info">
                        <strong>
                          {transliteratedTransactionNames[transaction.name] || transaction.name}
                        </strong>
                        <span>
                          {translatedTransactionDetails[transaction.detail] || transaction.detail}
                        </span>
                      </div>

                      <div className="transaction-amount">
                        <strong>
                          +₹{transaction.amount.toLocaleString('en-IN')}
                        </strong>
                        <span>{transaction.time}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>

        )
          : activePage === 'udhaar' ? (
            <section className="sales-page">
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">{t.udhaarPageEyebrow}</p>
                  <h2>{t.udhaarHeading}</h2>
                  <p className="welcome-description">
                    {t.udhaarDescription}
                  </p>
                </div>
              </div>

              <div className="panel sales-form-panel">
                <div className="panel-heading">
                  <div>
                    <h3>{t.addNewUdhaar}</h3>
                    <p>{t.udhaarFormDescription}</p>
                  </div>
                </div>

                <form className="sales-form" onSubmit={addUdhaar}>
                  <label>
                    {t.customerName}
                    <input
                      type="text"
                      placeholder={t.customerPlaceholder}
                      value={udhaarCustomer}
                      onChange={(e) => setUdhaarCustomer(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    {t.udhaarAmount}
                    <input
                      type="number"
                      placeholder={t.enterAmount}
                      min="1"
                      step="any"
                      value={udhaarAmount}
                      onChange={(e) => setUdhaarAmount(e.target.value)}
                      required
                    />
                  </label>

                  <button type="submit" className="sales-submit-btn">
                    + {t.addUdhaar}
                  </button>
                </form>
              </div>

              <div className="panel transactions-panel">
                <div className="panel-heading">
                  <div>
                    <h3>{t.customerUdhaar}</h3>
                    <p>{udhaarList.length} {t.customerRecords}</p>
                  </div>
                </div>

                <div className="transaction-list">

                  {udhaarList.map((item) => (
                    <div className="udhaar-card" key={item.id}>
                      <div className="transaction-icon sale">₹</div>

                      <div className="transaction-info">
                        <strong>
                          {transliteratedTransactionNames[item.customerName] || item.customerName}
                        </strong>
                        <span>
                          {t.total}: ₹{item.amount.toLocaleString('en-IN')}
                        </span>
                        <span>
                          {t.paid}: ₹{item.paid.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="udhaar-payment">
                        <strong>
                          ₹{(item.amount - item.paid).toLocaleString('en-IN')}
                        </strong>
                        <span>{t.pending}</span>

                        <input
                          type="number"
                          placeholder={t.paymentPlaceholder}
                          min="0.01"
                          step="any"
                          value={paymentAmount[item.id] || ''}
                          onChange={(e) =>
                            setPaymentAmount((previous) => ({
                              ...previous,
                              [item.id]: e.target.value,
                            }))
                          }
                          disabled={item.paid >= item.amount}
                        />

                        <button
                          type="button"
                          className="sales-submit-btn"
                          onClick={() => receivePayment(item.id)}
                          disabled={item.paid >= item.amount}
                        >
                          {t.receivePayment}
                        </button>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </section>

          ) : activePage === 'inventory' ? (


            /* INVENTORY PAGE */

            <section className="inventory-page">
              {inventory.filter((product) => product.quantity <= 5).length > 0 && (
                <div className="low-stock-alert">
                  <strong>⚠️ {t.lowStockAlert}</strong>

                  <p>
                    {inventory
                      .filter((product) => product.quantity <= 5)
                      .map((product) => `${translatedProductNames[product.name] || product.name} (${product.quantity} ${product.unit})`)
                      .join(', ')}
                    {' '}{t.stockRunningLow}
                  </p>
                </div>
              )}
              <div className="stock-value-card">
                <div>
                  <span>{t.totalStockValue}</span>
                  <h2>₹{totalStockValue.toLocaleString('en-IN')}</h2>
                  <p>{t.currentInventoryWorth}</p>
                </div>
                <span className="stock-value-icon">₹</span>
              </div>
              <div className="panel transactions-panel restock-history-panel">
                <div className="panel-heading">
                  <h3>{t.restockHistory}</h3>
                  <span>{restockHistory.length} {t.records}</span>
                </div>

                <div className="transaction-list">
                  {restockHistory.length === 0 ? (
                    <p className="no-products-message">
                      {t.noRestockHistory}
                    </p>
                  ) : (
                    restockHistory.map((record) => (
                      <div className="transaction-row" key={record.id}>
                        <div className="transaction-icon sale">+</div>

                        <div className="transaction-info">
                          <strong>{translatedProductNames[record.productName] || record.productName}</strong>
                          <span>
                            {t.added} {record.quantity} {record.unit} • {record.date}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="panel transactions-panel">
                <div className="panel-heading">
                  <h3>{t.stockMovementHistory}</h3>
                  <span>{stockMovementHistory.length} {t.records}</span>
                </div>

                <div className="transaction-list">
                  {stockMovementHistory.length === 0 ? (
                    <p className="no-products-message">
                      {t.noStockMovementHistory}
                    </p>
                  ) : (
                    stockMovementHistory.map((record) => (
                      <div className="transaction-row" key={record.id}>
                        <div
                          className={`transaction-icon ${record.type === 'sale' ? 'expense' : 'sale'
                            }`}
                        >
                          {record.type === 'sale' ? '−' : '+'}
                        </div>

                        <div className="transaction-info">
                          <strong>{translatedProductNames[record.productName] || record.productName}</strong>
                          <span>
                            {record.type === 'sale' ? t.sold : t.restocked}{' '}
                            {record.quantity} {record.unit} • {record.date}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="inventory-analytics">
                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.topSellingProducts}</h3>
                    <span>{t.top5}</span>
                  </div>

                  <div className="transaction-list">
                    {topSellingProducts.length === 0 ? (
                      <p className="no-products-message">
                        {t.noSalesData}
                      </p>
                    ) : (
                      topSellingProducts.map((product, index) => (
                        <div className="transaction-row" key={product.name}>
                          <div className="transaction-icon sale">
                            {index + 1}
                          </div>
                          <div className="transaction-info">
                            <strong>{translatedProductNames[product.name] || product.name}</strong>
                            <span>
                              {t.sold} {product.quantity} {product.unit}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.highestStockValue}</h3>
                    <span>{t.top5}</span>
                  </div>

                  <div className="transaction-list">
                    {highestStockValueProducts.map((product) => (
                      <div className="transaction-row" key={product.id}>
                        <div className="transaction-icon sale">₹</div>
                        <div className="transaction-info">
                          <strong>{translatedProductNames[product.name] || product.name}</strong>
                          <span>
                            ₹{getProductStockValue(product).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.lowStockProducts}</h3>
                    <span>{lowStockProducts.length} {t.products}</span>
                  </div>

                  <div className="transaction-list">
                    {lowStockProducts.length === 0 ? (
                      <p className="no-products-message">
                        {t.allProductsSufficientStock}
                      </p>
                    ) : (
                      lowStockProducts.map((product) => (
                        <div className="transaction-row" key={product.id}>
                          <div className="transaction-icon expense">!</div>
                          <div className="transaction-info">
                            <strong>{translatedProductNames[product.name] || product.name}</strong>
                            <span>
                              {product.quantity} {product.unit} {t.remaining}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.totalStockMovements}</h3>
                  </div>

                  <div className="stock-value-card">
                    <div>
                      <span>{t.totalMovements}</span>
                      <h2>{totalStockMovements}</h2>
                      <p>{t.salesAndRestockRecords}</p>
                    </div>
                    <span className="stock-value-icon">↕</span>
                  </div>
                </div>
              </div>
              <div className="welcome-row">
                <div>
                  <p className="eyebrow">{t.inventoryPageEyebrow}</p>
                  <h2>{t.inventoryHeading}</h2>
                  <p className="welcome-description">
                    {t.inventoryDescription}
                  </p>
                </div>
              </div>

              <div className="panel inventory-form-panel" style={{ marginBottom: '24px' }}>
                <div className="panel-heading">
                  <div>
                    <h3>{editingProductId !== null ? t.editProduct : t.addNewProduct}</h3>
                    <p>{t.enterProductDetails}</p>
                  </div>
                </div>

                <form className="sales-form" onSubmit={addProduct}>
                  <label>
                    {t.productName}
                    <input
                      type="text"
                      placeholder={t.enterProductName}
                      value={editingProductId !== null ? productNameInput : newProductName}
                      onChange={(e) => {
                        const selectedProduct = inventory.find(
                          (product) => product.name === e.target.value
                        )

                        setProductNameInput(e.target.value)
                        setNewProductName(e.target.value)
                        if (!e.target.value) {
                          setPricePerUnit('')
                        }

                        if (selectedProduct) {
                          setUnit(selectedProduct.unit)
                          setPricePerUnit(String(selectedProduct.price))
                        }
                      }}
                      required
                    />
                  </label>

                  <label>
                    {t.quantity}
                    <input
                      type="number"
                      placeholder={t.enterQuantity}
                      min="0.01"
                      step="any"
                      value={newProductQuantity}
                      onChange={(e) =>
                        setNewProductQuantity(e.target.value)
                      }
                      required
                    />
                  </label>

                  <label>
                    {t.unit}
                    <select
                      value={newProductUnit}
                      onChange={(e) => setNewProductUnit(e.target.value)}
                    >
                      <option value="kg">Kilogram (kg)</option>
                      <option value="g">Gram (g)</option>
                      <option value="litre">Litre</option>
                      <option value="ml">Millilitre (ml)</option>
                      <option value="piece">Piece</option>
                      <option value="packet">Packet</option>
                      <option value="dozen">Dozen</option>
                    </select>
                  </label>

                  <label>
                    {t.pricePerUnit}
                    <input
                      type="number"
                      placeholder={t.enterPrice}
                      min="0.01"
                      step="any"
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      required
                    />
                  </label>

                  <button type="submit" className="sales-submit-btn">
                    {editingProductId !== null ? t.updateProduct : t.addProduct}
                  </button>
                  {editingProductId !== null && (
                    <button
                      type="button"
                      className="cancel-edit-btn"
                      onClick={() => {
                        setEditingProductId(null)
                        setNewProductName('')
                        setNewProductQuantity('')
                        setNewProductUnit('kg')
                        setNewProductPrice('')
                      }}
                    >
                      {t.cancel}
                    </button>
                  )}
                </form>
              </div>

              <div className="panel transactions-panel">
                <div className="panel-heading">
                  <div>
                    <h3>{t.allProducts}</h3>
                    <p>{inventory.length} {t.productsInInventory}</p>
                  </div>
                </div>
                <div className="product-search">
                  <input
                    type="text"
                    placeholder={t.searchProducts}
                    value={searchProduct}
                    onChange={(e) => setSearchProduct(e.target.value)}
                  />
                </div>
                <div className="stock-filters">
                  <button
                    className={stockFilter === 'all' ? 'active' : ''}
                    onClick={() => setStockFilter('all')}
                  >
                    {t.all}
                  </button>

                  <button
                    className={stockFilter === 'inStock' ? 'active' : ''}
                    onClick={() => setStockFilter('inStock')}
                  >
                    {t.inStock}
                  </button>

                  <button
                    className={stockFilter === 'lowStock' ? 'active' : ''}
                    onClick={() => setStockFilter('lowStock')}
                  >
                    {t.lowStock}
                  </button>
                </div>
                <button
                  type="button"
                  className="export-inventory-btn"
                  onClick={exportInventory}
                >
                  ↓ {t.exportInventory}
                </button>
                <button
                  type="button"
                  className="export-inventory-btn"
                  onClick={exportLowStock}
                >
                  ↓ {t.exportLowStock}
                </button>

                <div className="transaction-list">
                  {inventory.filter((product) => {
                    const matchesSearch = product.name
                      .toLowerCase()
                      .includes(searchProduct.toLowerCase())

                    const matchesStock =
                      stockFilter === 'all' ||
                      (stockFilter === 'inStock' && product.quantity > 5) ||
                      (stockFilter === 'lowStock' && product.quantity <= 5)

                    return matchesSearch && matchesStock
                  }).length === 0 ? (
                    <p className="no-products-message">{t.noProductsFound}</p>
                  ) : (
                    inventory
                      .filter((product) => {
                        const matchesSearch = product.name
                          .toLowerCase()
                          .includes(searchProduct.toLowerCase())

                        const matchesStock =
                          stockFilter === 'all' ||
                          (stockFilter === 'inStock' && product.quantity > 5) ||
                          (stockFilter === 'lowStock' && product.quantity <= 5)

                        return matchesSearch && matchesStock
                      })
                      .map((product) => (
                        <div className="transaction-row" key={product.id}>
                          <div className="transaction-icon sale">▦</div>

                          <div className="transaction-info">
                            <strong>{translatedProductNames[product.name] || product.name}</strong>
                            <span className="product-stock-value">
                              {t.stockValue}: ₹{getProductStockValue(product).toLocaleString('en-IN')}
                            </span>
                            <span>
                              {product.quantity} {product.unit}
                              {product.quantity <= 5 ? (
                                <span className="low-stock-badge">{t.lowStock}</span>
                              ) : (
                                <span className="in-stock-badge">{t.inStock}</span>
                              )}
                            </span>
                          </div>

                          <div className="transaction-amount">
                            <strong>
                              ₹{product.price.toLocaleString('en-IN')}
                            </strong>
                            <span>{t.per} {product.unit}</span>
                            <div className="product-actions">
                              <button
                                type="button"
                                onClick={() => editProduct(product)}
                              >
                                {t.edit}
                              </button>

                              <button
                                type="button"
                                onClick={() => deleteProduct(product.id)}
                              >
                                {t.delete}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const quantity = window.prompt(
                                    `${t.addStockPrompt} (${product.unit})`
                                  )

                                  if (quantity !== null) {
                                    restockProduct(product.id, quantity)
                                  }
                                }}
                              >
                                {t.restock}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </section>

          ) : activePage === 'expenses' ? (
            <section className="sales-page">
              <div className="sales-header">
                <div>
                  <h2>{t.expensesHeading}</h2>
                  <p>{t.expensesDescription}</p>
                </div>
              </div>

              <div className="sales-form-container">
                <h3>{t.recordNewExpense}</h3>

                <form className="sales-form" onSubmit={addExpense}>
                  <label>
                    {t.expenseTitle}
                    <input
                      type="text"
                      placeholder={t.expenseTitlePlaceholder}
                      value={expenseTitle}
                      onChange={(e) => setExpenseTitle(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    {t.category}
                    <select
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value)}
                    >
                      <option value="Other">{t.other}</option>
                      <option value="Rent">{t.rent}</option>
                      <option value="Electricity">{t.electricity}</option>
                      <option value="Transport">{t.transport}</option>
                      <option value="Stock Purchase">{t.stockPurchase}</option>
                      <option value="Salary">{t.salary}</option>
                      <option value="Maintenance">{t.maintenance}</option>
                    </select>
                  </label>

                  <label>
                    {t.expenseAmount}
                    <input
                      type="number"
                      placeholder={t.enterExpenseAmount}
                      min="0.01"
                      step="0.01"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    {t.expenseDescription}
                    <input
                      type="text"
                      placeholder={t.expenseDescriptionPlaceholder}
                      value={expenseDescription}
                      onChange={(e) => setExpenseDescription(e.target.value)}
                    />
                  </label>

                  <button type="submit" className="sales-submit-btn">
                    {t.recordExpense}
                  </button>
                </form>
              </div>
              <div className="sales-form-container">
                <h3>{t.expenseSummary}</h3>

                <h2>
                  ₹{expenses.reduce((total, item) => total + item.amount, 0).toLocaleString('en-IN')}
                </h2>
                <p>{t.totalExpenses}</p>
              </div>

              <div className="transactions-panel">
                <h3>{t.expenseHistory}</h3>

                {expenses.length === 0 ? (
                  <p>{t.noExpensesRecorded}</p>
                ) : (
                  expenses.map((item) => (
                    <div className="transaction-row" key={item.id}>
                      <div className="transaction-icon expense">₹</div>

                      <div className="transaction-info">
                        <strong>{transliteratedTransactionNames[item.title] || item.title}</strong>
                        <span>
                          {t[
                            String(item.category)
                              .replace(/\s+/g, '')
                              .replace(/^./, (char) => char.toLowerCase())
                          ] || item.category} • {item.date}
                        </span>
                        {item.description && (
                          <span>
                            {translatedTransactionDetails[item.description] || item.description}
                          </span>
                        )}
                      </div>

                      <div className="transaction-amount">
                        -₹{item.amount.toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

          ) : activePage === 'reports' ? (
            <section className="sales-page">
              <div className="sales-header">
                <div>
                  <h2>{t.reportsHeading}</h2>
                  <p>{t.reportsDescription}</p>
                </div>
              </div>

              <div className="stats-grid">
                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.totalSales}</span>
                    <span className="stat-icon purple">↗</span>
                  </div>
                  <h3>
                    ₹{Number(sales).toLocaleString('en-IN')}
                  </h3>
                  <p>{t.recordedSales}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.totalExpenses}</span>
                    <span className="stat-icon red">₹</span>
                  </div>
                  <h3>
                    ₹{expenses
                      .filter((item) => isRecordInDateFilter(item.date, dateFilter))
                      .reduce((total, item) => total + item.amount, 0)
                      .toLocaleString('en-IN')}
                  </h3>
                  <p>{t.recordedExpenses}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.netProfit}</span>
                    <span className="stat-icon blue">₹</span>
                  </div>
                  <h3>
                    ₹{(
                      transactions
                        .filter((item) =>
                          item.type === 'sale' &&
                          isRecordInDateFilter(item.date, dateFilter)
                        )
                        .reduce((total, item) => total + Number(item.amount || 0), 0)
                      -
                      expenses
                        .filter((item) => isRecordInDateFilter(item.date, dateFilter))
                        .reduce((total, item) => total + Number(item.amount || 0), 0)
                    ).toLocaleString('en-IN')}
                  </h3>
                  <p>{t.estimatedSalesMinusExpenses}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.pendingUdhaar}</span>
                    <span className="stat-icon orange">◷</span>
                  </div>
                  <h3>₹{udhaarList.reduce((total, item) => total + item.amount - item.paid, 0).toLocaleString('en-IN')}</h3>
                  <p>{t.outstandingCustomerPayments}</p>
                </article>
                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.totalTransactions}</span>
                    <span className="stat-icon purple">▤</span>
                  </div>
                  <h3>
                    {transactions.filter((item) =>
                      isRecordInDateFilter(item.date, dateFilter)
                    ).length}
                  </h3>
                  <p>{t.recordedTransactions}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.filteredSales}</span>
                    <span className="stat-icon purple">₹</span>
                  </div>
                  <h3>
                    ₹{transactions
                      .filter((item) =>
                        item.type === 'sale' &&
                        isRecordInDateFilter(item.date, dateFilter)
                      )
                      .reduce((total, item) => total + Number(item.amount || 0), 0)
                      .toLocaleString('en-IN')}
                  </h3>
                  <p>{t.salesForSelectedDateFilter}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.weeklySales}</span>
                    <span className="stat-icon blue">↗</span>
                  </div>
                  <h3>
                    ₹{transactions
                      .filter((item) => {
                        if (item.type !== 'sale' || !item.date) return false

                        const saleDate = new Date(item.date)
                        const endDate = dateFilter === 'yesterday'
                          ? new Date(new Date().setDate(new Date().getDate() - 1))
                          : dateFilter !== 'today' && dateFilter !== 'all'
                            ? new Date(dateFilter + 'T00:00:00')
                            : new Date()

                        const startDate = new Date(endDate)
                        startDate.setDate(startDate.getDate() - 6)

                        return saleDate >= new Date(startDate.setHours(0, 0, 0, 0)) &&
                          saleDate <= new Date(endDate.setHours(23, 59, 59, 999))
                      })
                      .reduce((total, item) => total + Number(item.amount || 0), 0)
                      .toLocaleString('en-IN')}
                  </h3>
                  <p>{t.last7DaysFromSelectedDate}</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{t.monthlySales}</span>
                    <span className="stat-icon orange">▤</span>
                  </div>
                  <h3>
                    ₹{transactions
                      .filter((item) => {
                        if (item.type !== 'sale' || !item.date) return false

                        let referenceDate = new Date()

                        if (dateFilter === 'yesterday') {
                          referenceDate.setDate(referenceDate.getDate() - 1)
                        } else if (dateFilter !== 'today' && dateFilter !== 'all') {
                          const [year, month, day] = dateFilter.split('-').map(Number)
                          referenceDate = new Date(year, month - 1, day)
                        }

                        const saleDate = new Date(item.date)

                        return (
                          saleDate.getMonth() === referenceDate.getMonth() &&
                          saleDate.getFullYear() === referenceDate.getFullYear()
                        )
                      })
                      .reduce((total, item) => total + Number(item.amount || 0), 0)
                      .toLocaleString('en-IN')}
                  </h3>
                  <p>{t.salesForSelectedMonth}</p>
                </article>
              </div>
              <div className="panel transactions-panel sales-trend-panel">
                <div className="panel-heading">
                  <h3>{t.salesTrend}</h3>
                  <span>
                    {dateFilter === 'today'
                      ? t.last7Days
                      : dateFilter === 'yesterday'
                        ? t.sevenDaysEndingYesterday
                        : dateFilter === 'all'
                          ? t.last7Days
                          : t.sevenDaysEndingSelectedDate}
                  </span>
                </div>

                <div className="sales-trend-chart">
                  {salesTrend.map((item, index) => (
                    <div className="sales-trend-item" key={index}>
                      <div className="sales-trend-bar-wrapper">
                        <div
                          className="sales-trend-bar"
                          style={{
                            height: `${Math.max(
                              (item.amount /
                                Math.max(...salesTrend.map((day) => day.amount), 1)) *
                              100,
                              item.amount > 0 ? 5 : 0
                            )}%`,
                          }}
                          title={`₹${item.amount.toLocaleString('en-IN')}`}
                        />
                      </div>

                      <strong>₹{item.amount.toLocaleString('en-IN')}</strong>
                      <span>{t[item.day.toLowerCase()] || item.day}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="inventory-analytics sales-insights">
                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.topSellingProducts}</h3>
                    <span>{t.top5}</span>
                  </div>

                  <div className="transaction-list">
                    {topSellingProducts.length === 0 ? (
                      <p className="no-products-message">
                        {t.noSalesDataAvailable}
                      </p>
                    ) : (
                      topSellingProducts.map((product, index) => (
                        <div className="transaction-row" key={product.name}>
                          <div className="transaction-icon sale">
                            {index + 1}
                          </div>

                          <div className="transaction-info">
                            <strong>{translatedProductNames[product.name] || product.name}</strong>
                            <span>
                              {t.sold} {product.quantity} {product.unit}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.bestSalesDay}</h3>
                    <span>{t.last7Days}</span>
                  </div>

                  <div className="stock-value-card">
                    <div>
                      <span>{t[String(bestSalesDay.day).slice(0, 3).toLowerCase()] || bestSalesDay.day}</span>
                      <h2>₹{bestSalesDay.amount.toLocaleString('en-IN')}</h2>
                      <p>{t.highestSalesInLast7Days}</p>
                    </div>
                    <span className="stock-value-icon">↗</span>
                  </div>
                </div>
              </div>
              <div className="inventory-analytics expense-insights">
                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.expenseCategories}</h3>
                    <span>{expenseByCategory.length} {t.categoriesCount}</span>
                  </div>

                  <div className="transaction-list">
                    {expenseByCategory.length === 0 ? (
                      <p className="no-products-message">
                        No expense data available yet.
                      </p>
                    ) : (
                      expenseByCategory.map((item) => (
                        <div className="transaction-row" key={item.category}>
                          <div className="transaction-icon expense">₹</div>

                          <div className="transaction-info">
                            <strong>
                              {t[
                                String(item.category)
                                  .replace(/\s+/g, '')
                                  .replace(/^./, (char) => char.toLowerCase())
                              ] || item.category}
                            </strong>
                            <span>
                              ₹{item.amount.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.highestExpense}</h3>
                  </div>

                  <div className="stock-value-card">
                    <div>
                      {highestExpense ? (
                        <>
                          <span>
                            {t[
                              String(highestExpense.category)
                                .replace(/\s+/g, '')
                                .replace(/^./, (char) => char.toLowerCase())
                            ] || highestExpense.category}
                          </span>
                          <h2>
                            ₹{highestExpense.amount.toLocaleString('en-IN')}
                          </h2>
                          <p>
                            {transliteratedTransactionNames[highestExpense.title] ||
                              highestExpense.title}
                          </p>
                        </>
                      ) : (
                        <>
                          <h2>₹0</h2>
                          <p>{t.noExpensesRecorded}</p>
                        </>
                      )}
                    </div>

                    <span className="stock-value-icon">₹</span>
                  </div>
                </div>
              </div>
              <div className="inventory-analytics customer-insights">
                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.topCustomers}</h3>
                    <span>{t.top5}</span>
                  </div>

                  <div className="transaction-list">
                    {topCustomers.length === 0 ? (
                      <p className="no-products-message">
                        {t.noCustomerSalesDataAvailable}
                      </p>
                    ) : (
                      topCustomers.map((customer, index) => (
                        <div className="transaction-row" key={customer.name}>
                          <div className="transaction-icon sale">
                            {index + 1}
                          </div>
                          <div className="transaction-info">
                            <strong>{transliteratedTransactionNames[customer.name] || customer.name}</strong>
                            <span>
                              {t.totalPurchases}: ₹{customer.amount.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.udhaarLeaderboard}</h3>
                    <span>{t.top5}</span>
                  </div>

                  <div className="transaction-list">
                    {udhaarLeaderboard.length === 0 ? (
                      <p className="no-products-message">
                        {t.noPendingUdhaarAvailable}
                      </p>
                    ) : (
                      udhaarLeaderboard.map((customer, index) => (
                        <div className="transaction-row" key={customer.id}>
                          <div className="transaction-icon expense">
                            {index + 1}
                          </div>
                          <div className="transaction-info">
                            <strong>{transliteratedTransactionNames[customer.customerName] ||
                              customer.customerName}</strong>
                            <span>
                              {t.pending}: ₹{customer.pending.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="panel transactions-panel">
                  <div className="panel-heading">
                    <h3>{t.paymentRecovery}</h3>
                  </div>

                  <div className="stock-value-card">
                    <div>
                      <span>{t.totalRecovered}</span>
                      <h2>₹{totalUdhaarRecovered.toLocaleString('en-IN')}</h2>
                      <p>
                        {t.pending}: ₹{totalUdhaarPending.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <span className="stock-value-icon">₹</span>
                  </div>
                </div>
              </div>
              <div className="panel transactions-panel smart-insights-panel">
                <div className="panel-heading">
                  <h3>{t.smartBusinessInsights}</h3>
                  <span>{businessInsights.length} {t.insightsCount}</span>
                </div>

                <div className="smart-insights-list">
                  {businessInsights.length === 0 ? (
                    <p className="no-products-message">
                      {t.noBusinessInsightsAvailable}
                    </p>
                  ) : (
                    businessInsights.map((insight) => (
                      <div className="smart-insight-item" key={insight.id}>
                        <div className={`smart-insight-icon ${insight.type}`}>
                          {insight.type === 'warning'
                            ? '!'
                            : insight.type === 'success'
                              ? '✓'
                              : 'i'}
                        </div>

                        <div className="transaction-info">
                          <strong>{insight.title}</strong>
                          <span>{insight.message}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>

          ) : activePage === 'dashboard' ? (

            /* DASHBOARD PAGE */

            <>
              <section className="welcome-row">
                <div className="language-selector">
                  <label>Dashboard Language</label>
                  <select
                    value={uiLanguage}
                    onChange={(e) => setUiLanguage(e.target.value)}
                  >
                    <option value="hi">हिन्दी</option>
                    <option value="en">English</option>
                    <option value="hinglish">Hinglish</option>
                    <option value="bn">বাংলা</option>
                    <option value="ta">தமிழ்</option>
                    <option value="te">తెలుగు</option>
                    <option value="mr">मराठी</option>
                    <option value="gu">ગુજરાતી</option>
                    <option value="pa">ਪੰਜਾਬੀ</option>
                    <option value="kn">ಕನ್ನಡ</option>
                    <option value="ml">മലയാളം</option>
                  </select>
                </div>
                <div>
                  <p className="eyebrow">
                    {translations[uiLanguage]?.eyebrow || translations.en.eyebrow}
                  </p>
                  <h2>{translations[uiLanguage]?.welcome || translations.en.welcome}</h2>
                  <p className="welcome-description">
                    {translations[uiLanguage]?.description || translations.en.description}
                  </p>
                </div>

                <div className="date-filter-wrapper">
                  <select
                    className="date-filter"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  >
                    <option value="today">
                      {translations[uiLanguage]?.today || translations.en.today}
                    </option>

                    <option value="yesterday">
                      {translations[uiLanguage]?.yesterday || translations.en.yesterday}
                    </option>

                    <option value="all">
                      {translations[uiLanguage]?.allTime || translations.en.allTime}
                    </option>

                    {!['today', 'yesterday', 'all'].includes(dateFilter) && (
                      <option value={dateFilter}>
                        {new Date(dateFilter + 'T00:00:00').toLocaleDateString(
                          'en-IN',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}
                      </option>
                    )}
                  </select>
                  <input
                    type="date"
                    className="date-picker"
                    value={getCalendarDate(dateFilter)}
                    onChange={(e) => {
                      const selectedDate = e.target.value

                      if (!selectedDate) return

                      if (selectedDate === getCalendarDate('today')) {
                        setDateFilter('today')
                      } else if (selectedDate === getCalendarDate('yesterday')) {
                        setDateFilter('yesterday')
                      } else {
                        setDateFilter(selectedDate)
                      }
                    }}
                  />
                </div>
              </section>

              <section className="stats-grid">
                <article className="stat-card">
                  <div className="stat-top">
                    <span>{translations[uiLanguage]?.totalSales || translations.en.totalSales}</span>
                    <span className="stat-icon purple">↗</span>
                  </div>
                  <h3>
                    ₹{(
                      dateFilter === 'all'
                        ? Number(sales)
                        : transactions
                          .filter(
                            (item) =>
                              item.type === 'sale' &&
                              isRecordInDateFilter(item.date, dateFilter)
                          )
                          .reduce((total, item) => total + (Number(item.amount) || 0), 0)
                    ).toLocaleString('en-IN')}
                  </h3>
                  <p><span className="positive">↗ 12.8%</span> vs yesterday</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{translations[uiLanguage]?.totalExpenses || translations.en.totalExpenses}</span>
                    <span className="stat-icon red">₹</span>
                  </div>
                  <h3>
                    ₹{expenses
                      .filter((item) => isRecordInDateFilter(item.date, dateFilter))
                      .reduce((total, item) => total + (Number(item.amount) || 0), 0)
                      .toLocaleString('en-IN')}
                  </h3>
                  <p><span className="neutral">Recorded expenses</span></p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{translations[uiLanguage]?.totalOrders || translations.en.totalOrders}</span>
                    <span className="stat-icon blue">▤</span>
                  </div>
                  <h3>
                    {transactions.filter(
                      (item) =>
                        item.type === 'sale' &&
                        isRecordInDateFilter(item.date, dateFilter)
                    ).length}
                  </h3>
                  <p><span className="positive">↗ 8.2%</span> vs yesterday</p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{translations[uiLanguage]?.pendingUdhaar || translations.en.pendingUdhaar}</span>
                    <span className="stat-icon orange">◷</span>
                  </div>
                  <h3>₹{udhaarList.reduce((total, item) => total + item.amount - item.paid, 0).toLocaleString('en-IN')}</h3>
                  <p><span className="neutral">{udhaarList.filter((item) => item.amount > item.paid).length} customers</span></p>
                </article>

                <article className="stat-card">
                  <div className="stat-top">
                    <span>{translations[uiLanguage]?.lowStock || translations.en.lowStock}</span>
                    <span className="stat-icon red">▦</span>
                  </div>
                  <h3>{inventory.filter((item) => item.quantity <= 5).length.toString().padStart(2, '0')}</h3>
                  <p><span className="warning">Needs attention</span></p>
                </article>
              </section>

              <section className="voice-section">
                <div className="voice-copy">
                  <span className="voice-tag">
                    <span className="live-dot"></span> {voiceText.voiceTag}
                  </span>

                  <h2>
                    {voiceText.voiceHeadingStart}{' '}
                    <span>{voiceText.voiceHeadingHighlight}</span>
                  </h2>
                  <p>{message}</p>

                  {transcript && (
                    <div className="transcript">“{transcript}”</div>
                  )}

                  <div className="voice-examples">
                    <span>{voiceText.trySaying}</span>

                    <button onClick={() => processCommand('Rice ka price 90 rupaye kar do')}>
                      “{voiceText.voiceExample1}”
                    </button>

                    <button onClick={() => processCommand('Rahul ko 2 kilo chawal 60 rupaye kilo becha')}>
                      “{voiceText.voiceExample2}”
                    </button>

                    <button onClick={() => processCommand('Aaj 500 rupaye ki sale hui')}>
                      “{voiceText.voiceExample3}”
                    </button>

                    <button onClick={() => processCommand('Mera stock dikhao')}>
                      “{voiceText.voiceExample4}”
                    </button>
                  </div>
                </div>

                <div className="voice-control">
                  <button
                    className={`mic-button ${listening ? 'listening' : ''}`}
                    onClick={startListening}
                    aria-label={
                      listening ? voiceText.listening : voiceText.tapToSpeak
                    }
                  >
                    <span>{listening ? 'Ⅱ' : '🎙'}</span>
                  </button>
                  <strong>
                    {listening ? voiceText.listening : voiceText.tapToSpeak}
                  </strong>
                  <small>
                    {voiceText.canSpeak}
                  </small>
                </div>
              </section>

              <section className="content-grid">
                <article className="panel transactions-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>{dashboardCardTranslations[uiLanguage]?.recentTransactions || 'Recent Transactions'}</h3>
                      <p>{dashboardCardTranslations[uiLanguage]?.latestActivity || 'Your latest business activity'}</p>
                    </div>
                    <button onClick={() => setActivePage('sales')}>
                      {dashboardCardTranslations[uiLanguage]?.viewAll || 'View all'} →
                    </button>
                  </div>

                  <div className="transaction-list">
                    {transactions
                      .filter((item) => isRecordInDateFilter(item.date, dateFilter))
                      .slice(0, 5)
                      .map((transaction) => (
                        <div className="transaction-row" key={transaction.id}>
                          <div className={`transaction-icon ${transaction.type}`}>
                            {transaction.type === 'credit' ? '◷' : '↙'}
                          </div>

                          <div className="transaction-info">
                            <strong>
                              {transliteratedTransactionNames[transaction.name] || transaction.name}
                            </strong>
                            <span>
                              {translatedTransactionDetails[transaction.detail] || transaction.detail}
                            </span>
                          </div>

                          <div className="transaction-amount">
                            <strong
                              className={
                                transaction.type === 'credit' ? 'credit-amount' : ''
                              }
                            >
                              +₹{transaction.amount.toLocaleString('en-IN')}
                            </strong>
                            <span>{transaction.time}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </article>

                <article className="panel stock-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>{dashboardCardTranslations[uiLanguage]?.stockAlerts || 'Stock Alerts'}</h3>
                      <p>{dashboardCardTranslations[uiLanguage]?.itemsRunningLow || 'Items running low'}</p>
                    </div>
                    <button onClick={() => setActivePage('inventory')}>
                      {dashboardCardTranslations[uiLanguage]?.viewAll || 'View all'} →
                    </button>
                  </div>

                  <div className="stock-list">
                    <div className="stock-row">
                      <span className="product-emoji">🥛</span>
                      <div>
                        <strong>{dashboardCardTranslations[uiLanguage]?.amulMilk || 'Amul Milk'}</strong>
                        <span>{dashboardCardTranslations[uiLanguage]?.only4Packs || 'Only 4 packs left'}</span>
                      </div>
                      <span className="stock-badge">{dashboardCardTranslations[uiLanguage]?.low || 'Low'}</span>
                    </div>

                    <div className="stock-row">
                      <span className="product-emoji">🍚</span>
                      <div>
                        <strong>{dashboardCardTranslations[uiLanguage]?.basmatiRice || 'Basmati Rice'}</strong>
                        <span>{dashboardCardTranslations[uiLanguage]?.only2Kg || 'Only 2 kg left'}</span>
                      </div>
                      <span className="stock-badge">{dashboardCardTranslations[uiLanguage]?.low || 'Low'}</span>
                    </div>

                    <div className="stock-row">
                      <span className="product-emoji">🫗</span>
                      <div>
                        <strong>{dashboardCardTranslations[uiLanguage]?.cookingOil || 'Cooking Oil'}</strong>
                        <span>{dashboardCardTranslations[uiLanguage]?.only3Bottles || 'Only 3 bottles left'}</span>
                      </div>
                      <span className="stock-badge">{dashboardCardTranslations[uiLanguage]?.low || 'Low'}</span>
                    </div>
                  </div>
                </article>
              </section>
            </>

          ) : (

            /* OTHER PAGES */

            <section className="placeholder-panel">
              <span className="placeholder-icon">
                {navigation.find((item) => item.id === activePage)?.icon}
              </span>

              <h2>{pageTitle}</h2>
              <p>This section is ready for the next development step.</p>

              <button onClick={() => setActivePage('dashboard')}>
                ← Back to Dashboard
              </button>
            </section>
          )}
      </main>
    </div >
  )
}
export default App