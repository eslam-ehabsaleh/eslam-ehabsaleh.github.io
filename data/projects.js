// Add a project: copy one block, fill it in, and add its case-study files to index.html.
// Home statistics are calculated from this list. Only "published" projects with verified:true count.
window.PROJECTS = [{
  id: "bank-churn",
  status: "published",
  verified: true,
  title: "Why do bank customers leave?",
  subtitle: "Bank Customer Churn Analysis",
  datasetId: "bank-churn-10k",
  metrics: { customers: 10000 },
  tools: ["Microsoft Excel"],
  image: "assets/bank-excel.jpg",
  dashboard: "dashboards/bank-churn/index.html",
  note: "Web version of my Excel dashboard, built with the help of an AI tool."
}, {
  id: "global-electronics",
  status: "published",
  verified: true,
  title: "Why did revenue fall in 2020?",
  subtitle: "Global Electronics Retailer sales analysis",
  // Projects that use the same data must share datasetId, so totals are counted once.
  datasetId: "global-electronics-sales",
  metrics: { revenue: 55755479.59, orders: 26326, customers: 11887 },
  tools: ["Microsoft Excel", "Power Query", "Power Pivot", "DAX"],
  image: "assets/dashboard.jpg",
  dashboard: "dashboards/global-electronics/index.html"
}];
window.SITE = {
  url: 'https://eslam-ehabsaleh.github.io/',
  goat: 'eslamehab' // GoatCounter site code (the "xxx" in xxx.goatcounter.com). Empty = no visitor counter.
};

// Completed course tracks, shown under Skills. Add new ones here.
window.SITE.tracks=['SQL Fundamentals','Excel Fundamentals','Data Analysis with Excel Power Tools'].map(name=>({name,provider:'DataCamp'}));

// Text and key figures shown on each project card.
Object.assign(PROJECTS.find(p=>p.id==='global-electronics'),{
summary:'Revenue fell 49% from 2019 to 2020. This project looks at where the drop happened and what could be done about it.',
highlights:[['dollar','$55.76M','Revenue analyzed'],['cart','26,326','Orders'],['users','11,887','Customers']],
repo:'https://github.com/eslam-ehabsaleh/Global-Electronics-Sales-Analysis'});
Object.assign(PROJECTS.find(p=>p.id==='bank-churn'),{
summary:'1 in 5 customers left the bank. This project compares churn across customer groups to see who is leaving.',
highlights:[['users','10,000','Customers'],['percent','20.4%','Churn rate'],['pin','32.4%','Germany churn']],
repo:'https://github.com/eslam-ehabsaleh/bank-customer-churn-analysis'});
