import NavBar from "../components/navbar/NavBar";
import Footer from "../components/footer/Footer.jsx";
// import CardCountry from "../components/cardCountry/CardCountry.jsx";
import ListCountry from "../components/listCountry/ListCountry.jsx"


function HomePage () {
    return(
        <>

            <header>
                <NavBar />
            </header>
            <main>
                <ListCountry />
            </main>
            <footer>
                <Footer />
            </footer>
            

        </>
    )
}

export default HomePage