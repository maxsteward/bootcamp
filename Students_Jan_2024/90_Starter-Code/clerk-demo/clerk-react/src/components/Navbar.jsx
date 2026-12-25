// Navbar function component
function Navbar() {
    return (
        <>
            {/* Start of the navigation bar */}
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    {/* Brand name for the navbar */}
                    <a className="navbar-brand" href="/">ACC Blog</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    {/* What links should a user see when signed in? */}

                    {/* If we want to logout or sign out how can we accomplish this? */}
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar