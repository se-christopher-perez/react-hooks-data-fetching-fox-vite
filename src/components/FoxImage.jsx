import { useState, useEffect } from 'react';
import foxLogo from '../assets/fox-logo.png'

const API_URL = "https://randomfox.ca/floof/"

function FoxImage() {
  const [image, setImage] = useState(foxLogo)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch(API_URL)
      .then(r => {

        if (!r.ok) {

          console.log("Error")

        }

        return r.json()

      })
      .then(data => {

        setLoading(false)
        setImage(data.image)

      })
      .catch(error => console.log(error))

  }, [])

  function fetchFox() {

    setLoading(true)

    fetch(API_URL)
      .then(r => {

        if (!r.ok) {

          console.log("Error")

        }

        return r.json()

      })
      .then(data => {

        setLoading(false)
        setImage(data.image)

      })
      .catch(error => console.log(error))

  }

  return (
    <div>
      <p>Learn more about us!</p>
      {loading ? <p>Loading...</p> : <img src={image} alt="fox logo" />}
      <button onClick={fetchFox} >Fetch Fox</button>
    </div>
  );
}

export default FoxImage