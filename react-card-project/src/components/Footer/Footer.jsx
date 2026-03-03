import React from "react";
import './Footer.css';

function Footer() {
return(
    <footer class="footer">
        <div class="footer-div">
            <div class="foot-izq">
                <small class="creditos">Creado para Lenguaje de marcas - UE</small>
            </div>
            <div class="foot-der">
                <div class="socials-div">
                    <a href="https://www.spotify.com" class="link">Spotify</a>
                    <a href="#" class="link" >Twitter</a>
                </div>
            </div>
        </div>
    </footer>
)
}

export default Footer