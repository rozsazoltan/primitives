# Stack Overflow Question 79579372

- Question ID: 79579372
- Title: How to add a repeating header after injecting a page break at a specific table row?
- URL: https://stackoverflow.com/questions/79579372/how-to-add-a-repeating-header-after-injecting-a-page-break-at-a-specific-table-r
- Question author: Dóra Botos
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to generate a PDF using html2pdf.js from HTML that includes a dynamically filling table. The table may span multiple pages, and since I don't know where the page breaks are going to be, I can't place the simple page-breaker div. At the top of each page, I need to place a header (not a <thead> but a custom <div>)

I have code that puts the header where I manually place a page-breaker div, but I'd need this automated, and I can't get a hold of it for my life's sake..

```javascript
function injectHeadersForPDF() {

   document.querySelectorAll(".pdf-header-clone").forEach((el) => el.remove());


   const headerTemplate = document.querySelector(".header-content");
   const pageBreaks = document.querySelectorAll(".html2pdf__page-break");

   pageBreaks.forEach((breakEl) => {
       const clone = headerTemplate.cloneNode(true);
       clone.classList.add("pdf-header-clone");
       clone.style.marginBottom = "30px";
       breakEl.parentNode.insertBefore(clone, breakEl.nextSibling);
   });
}

document.getElementById("mentes").addEventListener("click", () => {
   const element = document.getElementById("card-body");

   injectHeadersForPDF();
   element.classList.add("pdf-mode");

   const opt = {
       margin: [10, 10, 10, 10],
       filename: "myfile.pdf",
       image: {
           type: "jpeg",
           quality: 0.99
       },
       html2canvas: {
           scale: 5,
           scrollX: 0,
           scrollY: 0,
           windowWidth: document.body.scrollWidth,
           windowHeight: document.body.scrollHeight,
       },
       jsPDF: {
           unit: "mm",
           format: "a3",
           orientation: "portrait"
       },
   };

   html2pdf()
       .set(opt)
       .from(element)
       .save()
       .then(() => {

           document.querySelectorAll(".pdf-header-clone").forEach((el) => el.remove());
           element.classList.remove("pdf-mode");
       });
});
```
