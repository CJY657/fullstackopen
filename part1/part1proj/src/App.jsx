const Header = (props) => {
  return (
    <>
      <h1> {props.course['name']} </h1>
    </>
  )
}

const Part = (props) => {
  return (
    <>
      <p> {props.course.name} {props.course.exercises} </p>
    </>
  )
}

const Content = (props) => {
  return (
  <>
    <Part course= {props.course.parts[0]} />
    <Part course= {props.course.parts[1]} />
    <Part course= {props.course.parts[2]} />
  </>
  )
}


const Total = (props) => {
  let sum = 0;
  props.course.parts.forEach(element => {
    sum = sum + element.exercises;
  });

  return (
    <>
      <p>Number if exercise {sum}</p>
    </>
  )
}

const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <>
      <Header course={course}/>   
      <Content course={course} />
      <Total course={course}/>
    </>
  )
}


export default App;
