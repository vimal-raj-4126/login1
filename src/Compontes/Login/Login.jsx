import React from "react";

function Login(){
    return(
        <div className="">
            <section className="A">
            <form action="">
                <div className="login">   
                    <div className="login-page">
                        <div className="heading">
                            <h1>login</h1>
                        </div>
                        <div className="inputs">
                            <input type="text" placeholder="Enter your name" required />
                            
                        </div>
                        <div className="inputs">
                            <input type="email" placeholder="Enter your Email" required />
                        </div>
                        <div className="inputs">
                            <input type="password" placeholder="Enter your password" required />
                        </div>
                        <div className="froget-passsword">
                            <a href="https://search.brave.com/search?q=google">Froget password</a>
                        </div>
                        <div className="button1">
                            <button type="sumbit">Login</button>
                        </div>
                        <div className="new">
                            <h4>Don't have an accound <a href="Sigin.jsx">sign up</a></h4>
                        </div>
                    </div>
            </div>
            </form>
            </section>
         
        </div>

    );
}

export default Login;