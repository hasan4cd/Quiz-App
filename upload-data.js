// Is file ko sirf ek baar run karna hai questions upload karne ke liye.
// Isay upar script tag me laga kar page refresh karen aur phir hata den.

async function uploadQuestionsToFirebase() {
    const questionsData = [
        { "question": "Q1. HTML stands for?", "options": ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyper Tech Markup Language"], "answer": 1 },
        { "question": "Q2. Which tag is used for the largest heading in HTML?", "options": ["<h6>", "<head>", "<h1>", "<heading>"], "answer": 2 },
        { "question": "Q3. What is the correct HTML element for inserting a line break?", "options": ["<lb>", "<br>", "<break>", "<hr>"], "answer": 1 },
        { "question": "Q4. Which character is used to indicate an end tag?", "options": ["/", "<", "^", "*"], "answer": 0 },
        { "question": "Q5. How can you make a numbered list in HTML?", "options": ["<ul>", "<list>", "<dl>", "<ol>"], "answer": 3 },
        { "question": "Q6. Which HTML element is used to specify a footer for a document or section?", "options": ["<bottom>", "<section>", "<footer>", "<aside>"], "answer": 2 },
        { "question": "Q7. What does CSS stand for?", "options": ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], "answer": 2 },
        { "question": "Q8. Which HTML tag is used to define an internal style sheet?", "options": ["<css>", "<script>", "<style>", "<link>"], "answer": 2 },
        { "question": "Q9. Which HTML attribute is used to define inline styles?", "options": ["class", "styles", "font", "style"], "answer": 3 },
        { "question": "Q10. Which CSS property is used to change the background color?", "options": ["color", "background-color", "bgcolor", "background-image"], "answer": 1 },
        { "question": "Q11. How do you add a background color for all <h1> elements?", "options": ["h1.all {background-color: #FFFFFF;}", "h1 {background-color: #FFFFFF;}", "all.h1 {background-color: #FFFFFF;}", "h1 {bg-color: #FFFFFF;}"], "answer": 1 },
        { "question": "Q12. Which CSS property is used to change the text color of an element?", "options": ["text-color", "fgcolor", "color", "font-color"], "answer": 2 },
        { "question": "Q13. Which CSS property controls the text size?", "options": ["font-style", "text-size", "font-size", "text-style"], "answer": 2 },
        { "question": "Q14. How do you display hyperlinks without an underline?", "options": ["a {text-decoration:none;}", "a {decoration:no-underline;}", "a {text-underline:none;}", "a {underline:none;}"], "answer": 0 },
        { "question": "Q15. How do you make each word in a text start with a capital letter?", "options": ["text-style:capitalize", "text-transform:capitalize", "transform:capitalize", "font-transform:capitalize"], "answer": 1 },
        { "question": "Q16. Which property is used to change the font of an element?", "options": ["font-family", "font-weight", "font-style", "font-type"], "answer": 0 },
        { "question": "Q17. How do you make the text bold in CSS?", "options": ["font:bold;", "font-weight:bold;", "style:bold;", "text-weight:bold;"], "answer": 1 },
        { "question": "Q18. Which property is used to change the left margin of an element?", "options": ["padding-left", "margin-left", "indent", "spacing-left"], "answer": 1 },
        { "question": "Q19. How do you select an element with id 'demo'?", "options": [".demo", "demo", "*demo", "#demo"], "answer": 3 },
        { "question": "Q20. How do you select elements with class name 'test'?", "options": ["test", ".test", "#test", "*test"], "answer": 1 },
        { "question": "Q21. Which HTML tag is used to specify a section that is quoted from another source?", "options": ["<source>", "<quote>", "<blockquote>", "<cite>"], "answer": 2 },
        { "question": "Q22. Which CSS property is used to create a flex container?", "options": ["display: block;", "display: flex;", "display: grid;", "display: inline-block;"], "answer": 1 },
        { "question": "Q23. In Flexbox, which property is used to control the alignment of items along the cross axis?", "options": ["justify-content", "align-items", "flex-direction", "align-content"], "answer": 1 },
        { "question": "Q24. Which CSS property is used to change the order of flex items?", "options": ["flex-order", "item-order", "order", "z-index"], "answer": 2 },
        { "question": "Q25. What is the default value of the position property in CSS?", "options": ["relative", "absolute", "fixed", "static"], "answer": 3 },
        { "question": "Q26. Which HTML element is used to define navigation links?", "options": ["<nav>", "<navigation>", "<links>", "<menu>"], "answer": 0 },
        { "question": "Q27. Which CSS unit is relative to the font-size of the element?", "options": ["px", "rem", "em", "%"], "answer": 2 },
        { "question": "Q28. What is the correct way to write a comment in CSS?", "options": ["// this is a comment", "/* this is a comment */", "# this is a comment", "<!-- this is a comment -->"], "answer": 1 },
        { "question": "Q29. Which CSS property allows you to specify a shadow for an element?", "options": ["shadow", "box-shadow", "element-shadow", "border-shadow"], "answer": 1 },
        { "question": "Q30. Which HTML5 tag is used to embed video files?", "options": ["<media>", "<movie>", "<video>", "<source>"], "answer": 2 },
        { "question": "Q31. Which CSS property is used to set the rounded corners for an element?", "options": ["border-style", "border-radius", "corner-radius", "border-round"], "answer": 1 },
        { "question": "Q32. Which tag is used to define emphasized text in HTML?", "options": ["<i>", "<em>", "<strong>", "<b>"], "answer": 1 },
        { "question": "Q33. Which CSS property is used to make a text italic?", "options": ["font-weight", "text-style", "font-style", "font-italic"], "answer": 2 },
        { "question": "Q34. Which property is used to center a block element horizontally using margins?", "options": ["margin: 0 center;", "margin: auto;", "align: center;", "text-align: center;"], "answer": 1 },
        { "question": "Q35. How do you write a comment in HTML?", "options": ["// this is a comment", "/* this is a comment */", "<!-- this is a comment -->", "# this is a comment"], "answer": 2 },
        { "question": "Q36. Which CSS property is used to set the height of an element?", "options": ["width", "size", "height", "set-height"], "answer": 2 },
        { "question": "Q37. Which attribute is used in the <input> tag to create a checkbox?", "options": ["type='check'", "type='checkbox'", "name='checkbox'", "value='checkbox'"], "answer": 1 },
        { "question": "Q38. Which CSS property is used to set the border color?", "options": ["border-color", "color-border", "border-style", "outline-color"], "answer": 0 },
        { "question": "Q39. Which CSS property is used to set an image as the background?", "options": ["image-background", "background-image", "bg-image", "background-source"], "answer": 1 },
        { "question": "Q40. Which property controls the repeat behavior of a background image?", "options": ["background-repetition", "background-repeat", "repeat-image", "bg-repeat"], "answer": 1 },
        { "question": "Q41. Which CSS property is used to set the stack order of elements?", "options": ["z-index", "vertical-align", "order", "stacking"], "answer": 0 },
        { "question": "Q42. Which tag is used to group inline-level elements?", "options": ["<div>", "<span>", "<section>", "<article>"], "answer": 1 },
        { "question": "Q43. Which CSS property determines how an element is displayed on the page?", "options": ["visibility", "appearance", "display", "type"], "answer": 2 },
        { "question": "Q44. Which HTML tag is used to create a horizontal rule (line)?", "options": ["<line>", "<hr>", "<br>", "<rule>"], "answer": 1 },
        { "question": "Q45. Which CSS property is used to set the vertical alignment of an element?", "options": ["align-items", "vertical-align", "valign", "align-content"], "answer": 1 },
        { "question": "Q46. Which property is used to set the space between letters in a text?", "options": ["word-spacing", "text-spacing", "letter-spacing", "character-spacing"], "answer": 2 },
        { "question": "Q47. Which property is used to change the mouse pointer appearance when hovering over an element?", "options": ["pointer", "mouse", "cursor", "hover-icon"], "answer": 2 },
        { "question": "Q48. How do you specify a background color in hexadecimal format?", "options": ["rgb(255, 255, 255)", "color: #ffffff", "background-color: #ffffff", "hex(#ffffff)"], "answer": 2 },
        { "question": "Q49. Which CSS property is used to create smooth transitions for other properties?", "options": ["animation", "transition", "transform", "smooth-move"], "answer": 1 },
        { "question": "Q50. Which property is used to set the width of an element?", "options": ["height", "width", "size", "thickness"], "answer": 1 }
    ];

    try {
        console.log("Uploading questions to Firebase...");
        await db.ref("questions").set(questionsData);
        alert("Saray 50 Normal HTML/CSS questions Firebase par upload hogaye hain!");
        console.log("Upload complete.");
    } catch (error) {
        console.error("Upload failed:", error);
        alert("Upload error: " + error.message);
    }
}
