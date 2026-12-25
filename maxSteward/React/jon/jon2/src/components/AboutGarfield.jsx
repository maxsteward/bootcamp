function AboutGarfield(props) {

  const {likes, dislikes} = props;
  
  const listOfLikes = likes.map(function(element, index){
    return <li key={index}>{element}</li>
  })

  const dislikesList = dislikes.map(function (el, ind) {
    return 
    (<li key={ind}>
      {el}
      </li>)
  })

  return (
    <>
      <h3>Garfield's Favorite Foods</h3>
      <ul>
        {listOfLikes}
      </ul>
      <h3>Things that Garfield hates</h3>
      <ol>
      </ol>
      {dislikes.map((element, index) => <li key={index}>{element}</li>)}
    </>
  )
}

export default AboutGarfield