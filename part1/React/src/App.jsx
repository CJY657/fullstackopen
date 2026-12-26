const Hello = (props) => {
  return (
    <div>
      <p> Hello {props.name}. </p>
      { console.log( props.name ) }
    </div>
  )
}


const App = () => {
  return (
    <>
    <p> test </p>
    <Hello name="CJY"/>
  </>
  )
}

export default App;