const Header = (props) => {
  return (
    <>
      <h1> {props.coursename} </h1>
    </>
  )
}

const Part = (props) => {
  return (
    <>
      <p> {props.part} {props.excercise} </p>
    </>
  )
}

const Content = (props) => {
  return (
  <>
    <Part part= {props.part[0]} excercise={props.exercise[0]} />
    <Part part= {props.part[1]} excercise={props.exercise[1]} />
    <Part part= {props.part[2]} excercise={props.exercise[2]} />
  </>
  )
}


const Total = (props) => {
  return (
    <>
      <p>Number if exercise {props.exercise[0] + props.exercise[1] + props.exercise[2]}</p>
    </>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <>
      <Header coursename={course}/>   
      <Content part={[part1, part2, part3]} exercise={[exercises1, exercises2, exercises3]} />
      <Total exercise={[exercises1, exercises2, exercises3]}/>
    </>
  )

}

export default App;
