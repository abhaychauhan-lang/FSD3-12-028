# React using Vite 
1. stop the server (ctrl+c)
2. run the server
    >npm run dev

# React Components 
1. js function that must return html contents 
2. file must be saved with .jsx
3. filename must start with capital letter 
    eg. App, Book, User , Product, ProductList 
4. component must be render as html tags 
    eg <App/>, <Book/> , <User/> <Product/> <ProductList/>
5. must be closed during rendering




# useState
It is a function of react package that will manage page state.
state means update on page(html) of any thing like button click, validation error , variable value change etc. 
- it returns two things: 
1. a variable 
2. a function

# useEffects
it is a function in react package that will automatically execute some code after page load. it also contains a dependency array that will tell how many time use effect will execute . if it is blank then execute only once.