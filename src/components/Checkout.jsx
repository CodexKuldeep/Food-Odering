import { useContext } from "react";
import { currencyFormater } from "../util/formatting";
import Modal from "./UI/Modal";
import CartContext from "../store/CartContext";
import Input from "./UI/Input";
import UserProgressContext from "../store/UserProgressContext";
import Button from "./UI/Button";
import useHttp from "../hooks/useHttp";

const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    }
}

export default function Checkout() {

    const cartContext = useContext(CartContext);
    const userprogressCtx = useContext(UserProgressContext);

    const {data, isLoading: isSending, error, sendRequest} = useHttp('http://localhost:3000/orders', requestConfig);

    const cartTotal = cartContext.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price,
        0
    );

    console.log(userprogressCtx.progress)
    function handleClose() {
        userprogressCtx.hideCheckout()
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Checkout handle submit")

        const fd = new FormData(event.target);
        const customerData = Object.fromEntries(fd.entries())

        sendRequest(JSON.stringify({
            order: {
                items: cartContext.items,
                customer: customerData
            }
        }))
    }

    let actions = (
        <>
            <Button onClick={handleClose} type="button" textOnly>Close</Button>
            <Button>Submit</Button>
        </>
    )

    if(isSending){
        actions = <span>ending ordser data...</span>
    }

    if(data && !error){
        return <Modal open={userprogressCtx.progress === 'checkout'} onClose={handleClose} >
            <h2>Success!</h2>
            <p>Your Order was Submitted succesfully.</p>
            <p>We will get back to you with more details via email within the few minutes..</p>
            <p className="modal-actions">
                <Button onClick={handleClose}>Okay</Button>
            </p>
        </Modal>
    }

    return (
        <Modal open={userprogressCtx.progress === 'checkout'} onClose={handleClose}>
            <form onSubmit={handleSubmit}>
                <h2>Checkout</h2>
                <p>Total Amount : {currencyFormater.format(cartTotal)}</p>

                <Input label="Full Name" type='text' id='name' />
                <Input label="E-Mail Address" type='email' id='email' />
                <Input label="Street" type='text' id='street' />
                <div className="control-row">
                    <Input label="Post Code" type='text' id='postal-code' />
                    <Input label="City" type='text' id='city' />
                </div>

                {error && <Error title="Failed to submit order" message={error}/>}
                <p className="modal-actions">
                    {actions}
                </p>
            </form>
        </Modal>
    )
}