
const CoinItem = (props) =>{
    const { name , image } = props 
    return (
        <div className="group hover:bg-blue-500 transition-colors rounded-md flex flex-col h-full justify-center items-center">
            <img className="w-[100px]" src={image}/>
            <h1 className="group-hover:text-white mt-5 text-blue-500 font-bold">{name}</h1>
        </div>
    )
}

export default CoinItem