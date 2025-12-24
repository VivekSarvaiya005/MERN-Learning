import { Link } from 'react-router-dom'
import Button from './Button';
import { logoNotbgRef } from '../utility/imagePath';

function Header() {
    return (
            <header>
        <div className="container">
                <nav>
                    <div className="logo"><img src={logoNotbgRef} alt="Logo" /> </div>
                    <div className="link">
                        <Link to='/'>Home</Link>
                        <Link to='/'>Details</Link>
                        <Link to='/'>Information</Link>
                        <Link to='/'>About</Link>
                        <Link to='/'>Profile</Link>
                        <Button type='button' text='Log-In' />
                    </div>
                </nav>
        </div>
            </header>
    );
}

export default Header;