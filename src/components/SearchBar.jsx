function SearchBar({query, onChange}){
 return(
  <div className = "searchbar">
   <input type = "search" 
    value = {query}
    onChange = {(q) => onChange(q.target.value)}
    placeholder = "Type to search"
    aria-label = "Type to search"
   ></input>
  </div>
 )
}

export default SearchBar