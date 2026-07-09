import './Header.css'

const Header = () => {
  return (
    <div className='header-center'>
      <div className='header-show'>
        <p>Say Hello to ToyStore!</p>
        <h1>
          Free Ecommerce
          <br />
          Template for Webflow
        </h1>
        <button className='show-btn'>Open Catalog</button>
      </div>
    </div>
  )
}

export default Header