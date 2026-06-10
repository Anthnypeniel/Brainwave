import { companyLogos } from '../constant'

const compLogos = ({className}) => {

  return (
    <div className={className} >
        <h5 className=' tagline mb-6 text-center text-n-1/50 ' >Helping People create beautiful content at </h5>
        <ul className='flex ' >
            {companyLogos.map((logo, i) => (
                <li className='flex ml-auto justify-center items-center mt-10 ' key={i} >
                    <img src={logo} width={134} height={28} alt="logo" />
                </li>
            ))}
        </ul>
    </div>
  )
}

export default compLogos