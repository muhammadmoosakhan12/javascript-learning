var englishMarks = Number(prompt("Enter English marks:"));
var urduMarks = Number(prompt("Enter Urdu marks:"));
var mathMarks = Number(prompt("Enter Math marks:"));
var scienceMarks = Number(prompt("Enter Science marks:"));
var socialStudiesMarks = Number(prompt("Enter Social Studies marks:"));

var totalMarks = 500;

var obtainedMarks = englishMarks + urduMarks + mathMarks + scienceMarks + socialStudiesMarks;

document.write("<table border='1'><tr> <th>English</th> <th>Urdu</th> <th>Math</th> <th>Science</th> <th>SocialStudies</th> </tr> <tr> <td>" + englishMarks + " </td> <td>" + urduMarks + " </td> <td>" + mathMarks + " </td> <td>" + scienceMarks + " </td> <td>" + socialStudiesMarks + " </td> </tr> <tr> <td>100</td> <td>100</td> <td>100</td> <td>100</td> <td>100</td> </tr> <tr> <td>Obtained Marks</td> <td>" + obtainedMarks + "</td></tr> <tr><td>Total Marks</td> <td>" + totalMarks + "</td></tr></table>");
