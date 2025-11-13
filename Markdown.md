## MEME TEMPLATE VIEWER

Ye simple and responsive react+vite project hai that fetches meme templates from the _Image Flip_ aur fir unko interactive cards ki form me show karta hai.. Isme search ki functionality bhi hai jisse if you search something by words ye agar present hoga to title wise search karke deta hai

## SETUP

1. First Maine Alag folder banaya jisme npm create vite@latest se ek naya vite project start kiya
2. fir mene project ke sare App.css and Index.css aur App.jsx jaisi files ko clear kia.
3. ab mene tailwind install kara.. then viteconfig.js me tailwind add kara

## TECH STACK USED

- **Frontend:** React + Vite se banaya hai
- **Styling:** Tailwind CSS use kara hai install karke
- **API:** Imgflip Meme API isme do (url aur name) use kara hai
- **Language:** JavaScript

## STEPS taken to make this project

src ke andar ek api folder banaya jisme useMemes.js file banayi

1. useMemes.js
   Data-fetching ke logic ko UI se alag karne ke liye ye alag se file banali.
   isme useEffect, useState import kara. Fir teen states banali, memes jisme array me sare memes ka data ajayega, 2sri state loading setLoading isko batane ke liye ki memes load hori hai ya hogyi, aur ek state error ke liye

fir useEffect ke andar ek async function bana liya jisme fetch ki madad se i got the data calling the api
use method ko called under useEffect
memes, error, loading return kar diya

useMemes ko export kar diya

2. MemeCard.jsx
   isme mene react import kara
   ek component define kara MemeCard
   isme do props jayenge object destructing kari, url aur name ki
   isme ek div banaya jisko tailwind class dedi.. and url and name ki jagah pr {} me url and name likh diye jisse card me name and url show hogye
   Ab ye MemeCard component ban gya jisko me apne app.jsx me render kara dunga

3. App.jsx
   app.jsx me react, use State import karliye
   Also imported useMemes.js and also MemeCard.jsx

ab useMemes hook ko call krdiya App component ke andar
jisse memes, loading and error agye teeno hamare pas

ab ek aur state banadi...term search karne ki jo bhi term hai vo change hoga input ke hisab se
ek function banadiya filter karne ke liye value jo input me hai uske according

I made a heading and a search component in jsx structure
fir agar loading ya error ho to conditional rendering kardi

Fir agar meme ki length 0 se badi ho matlb array me elements aye to meme cards me show krdia unko

## Conclusion

Aise karke using these three files,, a custom hook useMemes, and two jsx components
App.jsx and MemeCard.jsx i implemented this project
