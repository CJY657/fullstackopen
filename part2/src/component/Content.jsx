import Part from '../component/Part'

const Content = ({ course }) => {

  return (
  <>  
    {course.parts.map((co) => <Part key={co.name} course={co}/>)}
  </>
  )
}

export default Content