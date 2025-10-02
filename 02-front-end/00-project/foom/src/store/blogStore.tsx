import {create} from 'zustand'

interface Article{
    title:string,
    content:string,
    author:string,
    intro:string,
    slug:string
}

interface BlogState{
    articles: Article[],
    setArticles: (articles:Article[])=>void,
    // addArticle: (article:Article)=>void,
    // getArticleBySlug: (slug:string)=>Article;
}

export const useBlogStore = create<BlogState>((set)=>({
    articles:[],
    setArticles:(articles)=>set({articles:articles}),
    // addArticle:(article)=>set((state)=>({articles:[...state.articles,article]}))
    // getArticleBySlug:(slug)=>{return useBlogStore.articles.filter((a)=>a.slug==slug)[0]}
})
)
//get().articles.find((article:Article)=>article.slug==slug)

