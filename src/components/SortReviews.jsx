function SortReviews({sort, onSortChange, order, onOrderChange}){
 return(
  <div className = "sort">
   <select
    value = {sort}
    onChange = {(s) => onSortChange(s.target.value)}
    aria-label = "Sort by"
   >
    <option value = "rating">Rating</option>
    <option value = "date">Date</option>
   </select>
   <select 
    value = {order}
    onChange = {(o) => onOrderChange(o.target.value)}
    aria-label = "Descending/Ascending"
   >
    <option value = "desc">Descending</option>
    <option value = "asc">Ascending</option>
   </select>
  </div>
 )
}

export default SortReviews