import NavBar from "../components/navbar/NavBar";
import Footer from "../components/footer/Footer.jsx";
// import CardCountry from "../components/cardCountry/CardCountry.jsx";
import ListCountry from "../components/listCountry/ListCountry.jsx"


function HomePage () {
    return(
        <>

            <header>
                <h1>Home</h1>
                <NavBar />
            </header>
            <main>
                <h2>este será el main</h2>
                <ListCountry />
            </main>
            <footer>
                <Footer />
                <h2>footer</h2>
            </footer>
            

        </>
    )
}

export default HomePage