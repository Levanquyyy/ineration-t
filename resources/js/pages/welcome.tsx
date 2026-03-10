export default function Welcome() {
    return (
        <>
            <button onClick={() => (window.location.href = '/about')}>
                About
            </button>

            <h1 className="text-3xl font-bold underline">Hello world!</h1>
        </>
    );
}
