import Content from '../component/Content.jsx'
import Header from '../component/Header.jsx'
import Total from '../component/Total.jsx'


const Course = ({ course }) => {
    return (
        <>
            {
                course.map(
                    (co) => { return <div key={co.id}><Header key={co.name} course={co}/> <Content course={co}/>
                    <Total part={co.parts}/>
                    </div>}
                )
            }
        </>
    )
}

export default Course