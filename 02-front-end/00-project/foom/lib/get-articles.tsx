// import { useBlogStore } from "@/store/blogStore";


// export async function fetchArticle(){
//             const articles = useBlogStore((state)=>state.articles)
//             const setArticles = useBlogStore((state)=>state.setArticles)
//             const titleToSlug=(title1:string)=>{return title1.split("").map((a)=>a.toLowerCase()).filter((a)=>/^[A-Za-z ]+$/.test(a)).join("").split(" ").join("-")}

//             let response = await fetch("https://eternaltop-us.backendless.app/api/data/blog")
//             let data = await response.json()
//             let data2 = data.map((a)=>{return{...a,slug:titleToSlug(a.title)}})
//             setArticles(data2)
//             return data2
//         }