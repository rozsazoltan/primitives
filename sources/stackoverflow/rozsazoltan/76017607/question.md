# Stack Overflow Question 76017607

- Question ID: 76017607
- Title: Create a form with 1 button linking to a download and a email
- URL: https://stackoverflow.com/questions/76017607/create-a-form-with-1-button-linking-to-a-download-and-a-email
- Question author: Bayli Sade
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Hello i was just wondering if anyone knows a way to link a form button on submit to open a pdf as well as send a email to the admin email address I want it to sent to so I can see who got the pdf?
Here is my code:

    <div>
    <form action="https://www.the-grey-elephant.com/wp-content/uploads/2023/04/TGE-Ebook-8-Ways_Final.pdf" target="_blank">
      <label for="fname">First Name</label>
      <input type="text" id="fname" name="firstname" placeholder="Your name..">
  
      <label for="lname">Last Name</label>
      <input type="text" id="lname" name="lastname" placeholder="Your last name..">
  
      <label for="email">Email</label>
      <input type="text" id="email" name="email" placeholder="Your Email..">

      <label for="automation">Are You Running Esko's Automation Engine?</label>
      <select id="automation" name="automation">
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
    
      <input type="submit" value="GET IT">
    </form>
  </div>
