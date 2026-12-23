# Stack Overflow Question 78429099

- Question ID: 78429099
- Title: Syntax highlight <script type="text/x-tmpl"> in VSCode
- URL: https://stackoverflow.com/questions/78429099/syntax-highlight-script-type-text-x-tmpl-in-vscode
- Question author: Joe
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

[![x-tmpl in VSCode][1]][1]


  [1]: https://i.sstatic.net/fz53bkB6.png

Is there a way to get VSCode to highlight the syntax inside ````<script type="text/x-tmpl"></script>```` tags?

The file is a PHP file, and shows HTML correctly, but x-tmpl is a mix of Javascript and HTML and currently it is all white.

I understand ````text/x-tmpl```` is non-standard, but I thought there might be a way to tell VSCode to treat code inside user-defined tags as a certain language?

This is the code tagged in SO as HTML, and is how I would like VSCode to show it

````html
<script id="template-upload" type="text/x-tmpl">
    {% for (var i=0, file; file=o.files[i]; i++) { %}
        <tr class="template-upload fade show{%=o.options.loadImageFileTypes.test(file.type)?' image':''%}">
            <td>
                <span class="preview"></span>
            </td>
            <td>
                <p class="name">{%=file.name%}</p>
                <strong class="error text-danger"></strong>
            </td>
            <td>
                <p class="size">Processing...</p>
                <div class="progress progress-striped active" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="progress-bar progress-bar-success" style="width:0%;"></div></div>
            </td>
            <td>
                {% if (!o.options.autoUpload && o.options.edit && o.options.loadImageFileTypes.test(file.type)) { %}
                    <button class="btn btn-success edit" data-index="{%=i%}" disabled>
                        <i class="glyphicon glyphicon-edit"></i>
                        <span>Edit</span>
                    </button>
                {% } %}
                {% if (!i && !o.options.autoUpload) { %}
                    <button class="btn btn-primary start" disabled>
                        <i class="glyphicon glyphicon-upload"></i>
                        <span>Start</span>
                    </button>
                {% } %}
                {% if (!i) { %}
                    <button class="btn btn-warning cancel">
                        <i class="glyphicon glyphicon-ban-circle"></i>
                        <span>Cancel</span>
                    </button>
                {% } %}
            </td>
        </tr>
    {% } %}
</script>
````

Essentially I would like VSCode to interpret ````<script type="text/x-tmpl">```` as ````<script type="text/html">```` for the purposes of Syntax Highlighting
