// document.getElementById('summarize').addEventListener("click",()=>
// {
//     const resultDiv=document.getElementById("result");
//         const summaryType=document.getElementById("summary-type").value;
//     resultDiv.innerHTML='<div class="loader">';

//     // Get the user's API Key.

//     chrome.storage.sync.get(["geminiApiKey"],(geminiApiKey)=>
//     {
//         if(!geminiApiKey)
//         {
//             resultDiv.textContent="No Api Key set.Click the gear icon to add one ";
//             return ;
//         }

//   // Ask content.js for the page text.


  
//     chrome.tabs.query({active:true,currentWindow:true},([tab])=>
//     {
//         chrome.tabs.sendMessage(
//             tab.id,{type :"GET_ARTICLE_TEXT"},({text})=>
//             {
//                 // result.textContent=text?text.slice(0,300)+"-"
//                 // :"No article text found";
//                 if(!text)
//                 {
//                     resultDiv.textContent="Could extract text from this page ";
//                     return;
//                 }

//                 try{
// const summary=await getGemioniSummary(
//     text,
//     summaryType,geminiApiKey
// );

// resultDiv.textContent=summary;
//                 }catch(error)
//                 {
//                     resultDiv.textContent="Gemini error :" + error.message;
//                 }
//             }
//         );
//     });
// });
//     })

  

//     // Send text to Gemini 

//     // Will Return to the user.



//     async function getGemioniSummary(rawText,type,apiKey)
//     {
//         const max =20000;
//         const text=rawText.length>max ?rawText.slice(0,max)+"...":rawText;

//         const promptMap={
//             brief:`Summarize in 2-3 sentence:\n\n${text}`,
//             detailed :`Giev a detailed summary:\n\n${text}`,
//             bullets:`Summarize in 5-7 bullet points (start each line with "- "):\m\n${text}`,
//         };

//         const prompt=promptMap[type] ||promptMap.brief;

//         const res=await fetch(`https://generativelanguage.googleapis.com/vibeta/models/gemini-1.5-flash:generateContentkey=${apiKey}`,
//             {
//                 method:"POST",
//                 headers:{"Content-Type":"application/json"},
//                 body:JSON.stringify({
//                     contents:[{parts:[{text :prompt}]}],
//                     generationConfig:{temperature :0.2},
//                 })
//             }
//         );

//         if(!res.ok)
//         {
//             const{error}=await res.json();
//             throw new Error(error?.message || "Request failed");
//         }

//         const data=await res.json();
//         return data.candidates?.[0]?.content?.parts?.[0]?.text??"No Summary.";

//     }










// document.getElementById('summarize').addEventListener("click",()=>
// {
//     const resultDiv=document.getElementById("result");
//     const summaryType=document.getElementById("summary-type").value;
//     resultDiv.innerHTML='<div class="loader">';

//     // Get the user's API Key.
//     chrome.storage.sync.get(["geminiApiKey"],(geminiApiKey)=>
//     {
//         if(!geminiApiKey)
//         {
//             resultDiv.textContent="No Api Key set.Click the gear icon to add one ";
//             return ;
//         }

//     // Ask content.js for the page text.
//         chrome.tabs.query({active:true,currentWindow:true},([tab])=>
//         {
//             // FIX 1: Added 'async' to the callback function
//             chrome.tabs.sendMessage(
//                 tab.id,{type :"GET_ARTICLE_TEXT"},async ({text})=> 
//                 {
//                     if(!text)
//                     {
//                         resultDiv.textContent="Could extract text from this page ";
//                         return;
//                     }

//                     try{
//                         const summary=await getGemioniSummary(
//                             text,
//                             summaryType,geminiApiKey
//                         );

//                         resultDiv.textContent=summary;
//                     }catch(error)
//                     {
//                         resultDiv.textContent="Gemini error :" + error.message;
//                     }
//                 }
//             );
//         });
//     });
//     // FIX 2: Removed the extra closing '})' here

//     // Send text to Gemini 
//     // Will Return to the user.

//     async function getGeminiSummary(rawText,type,apiKey)
//     {
//         const max =20000;
//         const text=rawText.length>max ?rawText.slice(0,max)+"...":rawText;

//         const promptMap={
//             brief:`Summarize in 2-3 sentence:\n\n${text}`,
//             detailed :`Giev a detailed summary:\n\n${text}`,
//             // FIX 3: Corrected \m\n to \n\n
//             bullets:`Summarize in 5-7 bullet points (start each line with "- "):\n\n${text}`,
//         };

//         const prompt=promptMap[type] ||promptMap.brief;

//         // FIX 4: Corrected API URL (v1beta and added '?')
//         const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
//             {
//                 method:"POST",
//                 headers:{"Content-Type":"application/json"},
//                 body:JSON.stringify({
//                     contents:[{parts:[{text :prompt}]}],
//                     generationConfig:{temperature :0.2},
//                 })
//             }
//         );

//         if(!res.ok)
//         {
//             const{error}=await res.json();
//             throw new Error(error?.message || "Request failed");
//         }

//         const data=await res.json();
//         return data.candidates?.[0]?.content?.parts?.[0]?.text??"No Summary.";
//     }
// });








// document.getElementById('summarize').addEventListener("click",()=>
// {
//     const resultDiv=document.getElementById("result");
//     const summaryType=document.getElementById("summary-type").value;
//     resultDiv.innerHTML='<div class="loader">';

//     // Get the user's API Key.
//     chrome.storage.sync.get(["geminiApiKey"],(data)=> // FIX 1: The callback receives the data object
//     {
//         const apiKey = data.geminiApiKey; // FIX 1: Extract the key string
        
//         if(!apiKey) // FIX 1: Check the key value, not the whole object
//         {
//             resultDiv.textContent="No Api Key set.Click the gear icon to add one ";
//             return ;
//         }

//     // Ask content.js for the page text.
//         chrome.tabs.query({active:true,currentWindow:true},([tab])=>
//         {
//             // FIX 2: Added 'async' to the callback function
//             chrome.tabs.sendMessage(
//                 tab.id,{type :"GET_ARTICLE_TEXT"},async ({text})=> 
//                 {
//                     if(!text)
//                     {
//                         resultDiv.textContent="Could extract text from this page ";
//                         return;
//                     }

//                     try{
//                         // FIX 3: Corrected function name and used the extracted apiKey string
//                         const summary=await getGeminiSummary( 
//                             text,
//                             summaryType,
//                             apiKey 
//                         );

//                         resultDiv.textContent=summary;
//                     }catch(error)
//                     {
//                         resultDiv.textContent="Gemini error :" + error.message;
//                     }
//                 }
//             );
//         });
//     });
//     // Removed the extra closing '})' here

//     // Send text to Gemini 
//     // Will Return to the user.

//     async function getGeminiSummary(rawText,type,apiKey)
//     {
//         const max =20000;
//         const text=rawText.length>max ?rawText.slice(0,max)+"...":rawText;

//         const promptMap={
//             brief:`Summarize in 2-3 sentence:\n\n${text}`,
//             detailed :`Give a detailed summary:\n\n${text}`, // FIX 4: Corrected Giev to Give
//             // FIX 5: Corrected \m\n to \n\n
//             bullets:`Summarize in 5-7 bullet points (start each line with "- "):\n\n${text}`,
//         };

//         const prompt=promptMap[type] ||promptMap.brief;

//         // FIX 6: Corrected API URL (v1beta and added '?')
//         const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
//             {
//                 method:"POST",
//                 headers:{"Content-Type":"application/json"},
//                 body:JSON.stringify({
//                     contents:[{parts:[{text :prompt}]}],
//                     generationConfig:{temperature :0.2},
//                 })
//             }
//         );

//         if(!res.ok)
//         {
//             const{error}=await res.json();
//             throw new Error(error?.message || "Request failed");
//         }

//         const data=await res.json();
//         return data.candidates?.[0]?.content?.parts?.[0]?.text??"No Summary.";
//     }
// });






// document.getElementById("summarize").addEventListener("click", async () => {
//   const resultDiv = document.getElementById("result");
//   resultDiv.innerHTML = '<div class="loading"><div class="loader"></div></div>';

//   const summaryType = document.getElementById("summary-type").value;

//   // Get API key from storage
//   chrome.storage.sync.get(["geminiApiKey"], async (result) => {
//     if (!result.geminiApiKey) {
//       resultDiv.innerHTML =
//         "API key not found. Please set your API key in the extension options.";
//       return;
//     }

//     chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
//       chrome.tabs.sendMessage(
//         tab.id,
//         { type: "GET_ARTICLE_TEXT" },
//         async (res) => {
//           if (!res || !res.text) {
//             resultDiv.innerText =
//               "Could not extract article text from this page.";
//             return;
//           }

//           try {
//             const summary = await getGeminiSummary(
//               res.text,
//               summaryType,
//               result.geminiApiKey
//             );
//             resultDiv.innerText = summary;
//           } catch (error) {
//             resultDiv.innerText = `Error: ${
//               error.message || "Failed to generate summary."
//             }`;
//           }
//         }
//       );
//     });
//   });
// });

// document.getElementById("copy-btn").addEventListener("click", () => {
//   const summaryText = document.getElementById("result").innerText;

//   if (summaryText && summaryText.trim() !== "") {
//     navigator.clipboard
//       .writeText(summaryText)
//       .then(() => {
//         const copyBtn = document.getElementById("copy-btn");
//         const originalText = copyBtn.innerText;

//         copyBtn.innerText = "Copied!";
//         setTimeout(() => {
//           copyBtn.innerText = originalText;
//         }, 2000);
//       })
//       .catch((err) => {
//         console.error("Failed to copy text: ", err);
//       });
//   }
// });

// async function getGeminiSummary(text, summaryType, apiKey) {
//   // Truncate very long texts to avoid API limits (typically around 30K tokens)
//   const maxLength = 20000;
//   const truncatedText =
//     text.length > maxLength ? text.substring(0, maxLength) + "..." : text;

//   let prompt;
//   switch (summaryType) {
//     case "brief":
//       prompt = `Provide a brief summary of the following article in 2-3 sentences:\n\n${truncatedText}`;
//       break;
//     case "detailed":
//       prompt = `Provide a detailed summary of the following article, covering all main points and key details:\n\n${truncatedText}`;
//       break;
//     case "bullets":
//       prompt = `Summarize the following article in 5-7 key points. Format each point as a line starting with "- " (dash followed by a space). Do not use asterisks or other bullet symbols, only use the dash. Keep each point concise and focused on a single key insight from the article:\n\n${truncatedText}`;
//       break;
//     default:
//       prompt = `Summarize the following article:\n\n${truncatedText}`;
//   }

//   try {
//     const res = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               parts: [{ text: prompt }],
//             },
//           ],
//           generationConfig: {
//             temperature: 0.2,
//           },
//         }),
//       }
//     );

//     if (!res.ok) {
//       const errorData = await res.json();
//       throw new Error(errorData.error?.message || "API request failed");
//     }

//     const data = await res.json();
//     return (
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "No summary available."
//     );
//   } catch (error) {
//     console.error("Error calling Gemini API:", error);
//     throw new Error("Failed to generate summary. Please try again later.");
//   }
// }









document.getElementById("summarize").addEventListener("click", () => { // Removed 'async' here as it's not needed for the immediate function
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = '<div class="loading"><div class="loader"></div></div>';

  const summaryType = document.getElementById("summary-type").value;

  // Get API key from storage
  chrome.storage.sync.get(["geminiApiKey"], async (result) => {
    if (!result.geminiApiKey) {
      resultDiv.innerHTML =
        "API key not found. Please set your API key in the extension options.";
      return;
      
    }

    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      
      // CRITICAL FIX 1: Inject content.js before sending the message
      // This prevents the "Receiving end does not exist" error.
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js'] // Assuming your content script is named content.js
      }, () => {
        
        if (chrome.runtime.lastError) {
          resultDiv.innerText = "Error: Cannot run on this page (e.g., Chrome internal page).";
          return;
        }

        chrome.tabs.sendMessage(
          tab.id,
          { type: "GET_ARTICLE_TEXT" },
          async (res) => {
            if (chrome.runtime.lastError) {
                // Catches message send failures if the tab navigates or content script failed unexpectedly
                resultDiv.innerText = "Error: Failed to communicate with the page.";
                return;
            }

            if (!res || !res.text) {
              resultDiv.innerText =
                "Could not extract article text from this page.";
              return;
            }

            try {
              const summary = await getGeminiSummary(
                res.text,
                summaryType,
                result.geminiApiKey
              );
              resultDiv.innerText = summary;
            } catch (error) {
              resultDiv.innerText = `Error: ${
                error.message || "Failed to generate summary."
              }`;
            }
          }
        );
      });
    });
  });
});

document.getElementById("copy-btn").addEventListener("click", () => {
  const summaryText = document.getElementById("result").innerText;

  if (summaryText && summaryText.trim() !== "") {
    navigator.clipboard
      .writeText(summaryText)
      .then(() => {
        const copyBtn = document.getElementById("copy-btn");
        const originalText = copyBtn.innerText;

        copyBtn.innerText = "Copied!";
        setTimeout(() => {
          copyBtn.innerText = originalText;
        }, 2000);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
      });
  }
});

async function getGeminiSummary(text, summaryType, apiKey) {
  // Truncate very long texts to avoid API limits (typically around 30K tokens)
  const maxLength = 20000;
  const truncatedText =
    text.length > maxLength ? text.substring(0, maxLength) + "..." : text;

  let prompt;
  switch (summaryType) {
    case "brief":
      prompt = `Provide a brief summary of the following article in 2-3 sentences:\n\n${truncatedText}`;
      break;
    case "detailed":
      prompt = `Provide a detailed summary of the following article, covering all main points and key details:\n\n${truncatedText}`;
      break;
    case "bullets":
      prompt = `Summarize the following article in 5-7 key points. Format each point as a line starting with "- " (dash followed by a space). Do not use asterisks or other bullet symbols, only use the dash. Keep each point concise and focused on a single key insight from the article:\n\n${truncatedText}`;
      break;
    default:
      prompt = `Summarize the following article:\n\n${truncatedText}`;
  }

  try {
    // CRITICAL FIX 2: Corrected the model name which was causing the 404 Not Found error
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, // Changed gemini-1.5-flash to gemini-2.5-flash
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
          },
        }),
      }
    );

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error?.message || "API request failed");
    }

    const data = await res.json();
    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No summary available."
    );
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate summary. Please try again later.");
  }
}