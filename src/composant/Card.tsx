function Card() {
    return (
        <div id='card-container' className="flex flex-col md:flex-row gap-2">
            <div id="card1" className="w-full md:w-3/4 bg-gray-200 p-32 rounded-lg">
            
                <img src="https://via.placeholder.com/400x300" alt="Photo 1" className="w-full h-auto rounded" />
            </div>
            <div id="card2" className="w-full md:w-1/4 bg-gray-200 p-4 rounded-lg">
            
                <img src="https://via.placeholder.com/200x300" alt="Photo 2" className="w-full h-auto rounded" />
            </div>
        </div>
    );
}

export default Card;