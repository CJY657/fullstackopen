import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.',
    'Prolific programmers contribute to certain disaster.',
    'Let us change our traditional attitude to the construction of programs. Instead of imagining that our main task is to instruct a computer what to to, let us concentrate rather on explaining to human beings what we want a computer to do.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState({})

  const chooseNum = () => {
    const minCeiled = Math.ceil(0);
    const maxFloored = Math.floor(anecdotes.length);
    const ran = Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled)
    setSelected(ran)
  }

  const handleVotes = () => {
    setVotes(
      (prevvotes) => (
        {
          ...prevvotes,
          [selected]: (prevvotes[selected] || 0) + 1
        }
      )
    )
  }

  const entries = Object.entries(votes)
  const mostVotedIndex = entries.length > 0
    ? entries.sort(([, v1], [, v2]) => v2 - v1)[0][0]
    : null

  return (
    <>
    <h2>Anecdote of the day</h2>
    <div>
      {anecdotes[selected]}
    </div>
    <div>has {votes[selected] || 0} votes</div>
    <button onClick={handleVotes}>vote</button>
    <button onClick={chooseNum}>next anecdote</button>

    <h2>Anecdote with most votes</h2>
    <div>{ anecdotes[mostVotedIndex] }</div>
    </>
  )
}

export default App