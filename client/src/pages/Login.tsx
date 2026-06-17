import { use, useState } from "react"
import { heroSectionData } from "../assets/assets"

const Login = () => {


    const [isLoginState,SetIsLoginState] = useState(true)
    const [name,SetName] = useState("")
    const [email,SetEmail] = useState("")
    const [password,SetPassword] = useState("")
    const [loading,SetLoading] = useState(false)

    const handleSubmit = async(e: React.SubmitEvent)=>{
        e.preventDefault()
        SetLoading(true);
        setTimeout(()=> window.location.href = '/', 1000)

    }


  return (
    <div className="min-h-screen flex">
        {/* left side */}
        <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center justify-center">
        <img src={heroSectionData.hero_image} alt=""  className="absolute inset-0 object-cover h-full bg-center opacity-10"/>
        <div className="relative text-center px-12">
            <h2 className="text-4xl font-semibold text-white mb-4">Welcome to Instacart</h2>
            <p className="text-white/60 font-serif text-xl max-w-sm mx-auto">fresh groceries and organic produce, delivered to your door step.</p>
        </div>
        </div>
        {/* right side */}

    </div>
  )
}

export default Login