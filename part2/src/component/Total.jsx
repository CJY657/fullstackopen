const Total = ({ part }) => {
  const initial = 0;
  const sum = part.reduce(
    (acuumulator, current) =>  current.exercises + acuumulator, 
    initial
  )
  
  return (
    <>
      <p><b>total of {sum} exercises</b></p>
    </>
  )
}

export default Total