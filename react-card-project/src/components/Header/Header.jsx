import React from 'react'
import './Header.css'
import logo from '../../assets/spotify-logo.png'

function Header() {
return(
    <header class="header">
        <div class="header-container">
            <div class="header-izq">
                <a href="#" class="logo-container">
                    <img src={logo} className='logo' id='logo_luna'></img>
                </a>
            </div>
            <div class="header-right">
                <ul class="header-menu">
                    <li class="link1">
                        <a href="#" class="link">
                            Inicio
                        </a>
                    </li>
                    <li class="link2">
                        <a href="#" class="link">
                            Biblioteca
                        </a>
                    </li>
                    <li class="link3">
                        <a href="#" class="link">
                            Cuenta
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </header>
)
}

export default Header