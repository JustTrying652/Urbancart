function About() {

    //internal css

    const headingStyles = {
        color: "blue",
        fontSize: "30px",
        fontWeight: "bold",

    }

    const paragraphStyles = {
        fontStyle: "italic",
    }

    const imageStyles = {
        width: "400px",
        height: "200px",
        borderRadius: "10px",
    }

    return (
        <div>
            <h1 style={headingStyles}>About Urban Cart</h1>
            <p style={paragraphStyles}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error iusto, quas, adipisci architecto alias exercitationem saepe aspernatur quasi, hic nesciunt nobis quos odio? Nemo itaque incidunt ad, error aliquam repellat?
            Vel, voluptates hic eveniet beatae fugit aut et asperiores rerum aliquam fugiat ut minus molestias cumque aperiam laborum libero placeat? Accusamus sint vero dolorem voluptate facere nesciunt. Non, dolore aspernatur.
            Excepturi voluptates reprehenderit maiores amet, ullam minima repellat quia optio voluptatibus deleniti labore quo, necessitatibus architecto? Architecto quibusdam alias quaerat at, ab illum dolore vel quod illo excepturi id accusantium!</p>

            <img src="images/car1.png" alt="" style={imageStyles} />





        </div>
    );
}

export default About;