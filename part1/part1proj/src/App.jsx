import { useState } from 'react'

const StatisticLine = ({ text, value }) => {
  return (
    <>

      <tr>
        <td>{text}</td>
        <td>{value}</td>
      </tr>
    </>
  )
}

const Showstatistic = ({good, bad, neutral}) => {
  const total = (good + bad + neutral)
  if(good===0 && neutral === 0 && bad === 0){
    return (
      <>
        <h1>statistics</h1>
        <p>no feedbackgiven</p>
      </>
    )
  }else{
    return (
    <>
      <h1>statistics</h1>
      <table>
      <tbody>
      <StatisticLine text="good" value={good}/>
      <StatisticLine text="neutral" value={neutral}/>
      <StatisticLine text="bad" value={bad}/>
      <StatisticLine text="all" value={ good + neutral + bad}/>
      <StatisticLine text="average" value={(((good - bad) / total) * 100).toFixed(1) + ' %'}/>
      <StatisticLine text="positive" value={(good / total).toFixed(1) + ' %' }/>
      </tbody>
      </table>
    </>
  )}
}

const Button = ({ text, method }) => {
  return (
    <>
      <button onClick={method}> {text} </button>
    </>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  let total = good + bad + neutral
  return (
    <>
      <h1>give feedback</h1>
      <Button text="good" method={() => { setGood(good + 1) }}/>
      <Button text="neutral" method={() => { setNeutral(neutral + 1) }}/>
      <Button text="bad" method={() => { setBad(bad + 1) }}/>
      <Showstatistic good={good} neutral={neutral} bad={bad}/>
    </>
  )
}

export default App