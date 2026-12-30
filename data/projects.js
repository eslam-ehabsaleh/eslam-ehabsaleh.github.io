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
// Put the CV at assets/cv.pdf, then set file and updated (for example "January 2027").
window.SITE = { cv: { file: null, updated: null } };

// Completed course tracks, shown under Skills. Add new ones here.
window.SITE.tracks=['SQL Fundamentals','Excel Fundamentals','Data Analysis with Excel Power Tools'].map(name=>({name,provider:'DataCamp'}));
