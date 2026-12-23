# Stack Overflow Question 76109336

- Question ID: 76109336
- Title: Javascript is not able to load the list of HTML files in Static Website
- URL: https://stackoverflow.com/questions/76109336/javascript-is-not-able-to-load-the-list-of-html-files-in-static-website
- Question author: skm
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a static website, hosted on Azure (with free plan). The following is the structure of my website:

[![enter image description here][1]][1]


**Goal:** I want that the webpage `all-travel-blogs.html` display the titles of all the travel blogs present inside the folder `travel-blogs`. To achieve this, I have the following `javascript` present in the file `bloglist.js` file:

	function getBlogList() {
	   var blogsFolder = './travel-blogs';
	   var xhr = new XMLHttpRequest();
	   xhr.onreadystatechange = function() {
		   if (xhr.readyState === 4) {
			   if (xhr.status === 200) {
				   var blogList = document.getElementById('blogList');
				   var blogFiles = xhr.responseText.split('\n');
				   var blogHTML = '';
				   for (var i = 0; i < blogFiles.length; i++) {
					   if (blogFiles[i]) {
						   var blogTitle = getBlogTitle(blogFiles[i]);
						   var blogIntro = getBlogIntro(blogFiles[i]);
						   blogHTML += '<div><a href="' + blogsFolder + '/' + blogFiles[i] + '">' + blogTitle + '</a><p>' + blogIntro + '</p></div>';
					   }
				   }
				   blogList.innerHTML = blogHTML;
			   } else {
				   console.error('Failed to load blog files');
			   }
		   }
	   };
	   xhr.open('GET', blogsFolder, true);
	   xhr.send();
	}

	function displayBlogList() {
	   getBlogList();
	}

	function getBlogTitle(blogFile) {
	   // Extract the title from the file name
	   return blogFile.substring(0, blogFile.indexOf('.html'));
	}

	function getBlogIntro(blogFile) {
	   // Get the first <p> element from the blog file
	   var xhr = new XMLHttpRequest();
	   xhr.open('GET', './travel-blogs/' + blogFile, false);
	   xhr.send();
	   var blogHTML = xhr.responseText;
	   var parser = new DOMParser();
	   var doc = parser.parseFromString(blogHTML, 'text/html');
	   return doc.querySelector('p').innerHTML;
	}

**Code of the HTML Page to list all Travel blogs:**

	<!DOCTYPE html>
	<html lang="en">
	<head>
		<meta charset="UTF-8">
		<title>Travel Blog List</title>
		<script src="./bloglist.js"></script>
	</head>
	<body onload="displayBlogList()">
		<h1>Travel Blog List</h1>
		<div id="blogList"></div>
	</body>
	</html>


**PROBLEM:** Since, the webpage was not displaying the list of blogs, I opened the **Inspect** webpage and found that I am getting following errors:

> Access to XMLHttpRequest at 'file:///C:/github-client/Website/Eterna-Bootstrap-Theme-based-website/blogs/blogs/travel-blogs' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: http, data, isolated-app, chrome-extension, chrome, https, chrome-untrusted.

[![enter image description here][2]][2]

**UPDATE:**

As per the suggestion, I installed the **Live Server** extension to test running the webpage on a local server. But still it is not working as shown in the screenshot below:

[![enter image description here][3]][3]


  [1]: https://i.sstatic.net/t04Ud.png
  [2]: https://i.sstatic.net/5cVGY.png
  [3]: https://i.sstatic.net/NAWSu.png
