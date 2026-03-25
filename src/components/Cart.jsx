import { useContext } from "react";
import Modal from "./UI/Modal";
import CartContext from "../store/CartContext";
import { currencyFormater } from "../util/formatting";
import UserProgressContext from "../store/UserProgressContext";
import Button from "./UI/Button";
import CartItem from "./CartItem";

export default function Cart() {

    const cartContext = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const cartTotal = cartContext.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price,
        0
    );

    function handleHideCart() {
        userProgressCtx.hideCart();
    }

    function handleShowCheckout() {
        console.log('does this method inc=voked')
        userProgressCtx.hideCart()
        userProgressCtx.showCheckout()

    }
    console.log(userProgressCtx.progress)

    return <Modal
        className="cart"
        open={userProgressCtx.progress === 'cart'}
        onClose={userProgressCtx.progress === 'cart' ? handleHideCart : null}>
        <h2>Your Cart</h2>
        <ul>
            {cartContext.items.map(item => (
                <CartItem
                    key={item.id}
                    name={item.name}
                    quantity={item.quantity}
                    price={item.price}
                    onIncrease={() => cartContext.addItem(item)}
                    onDecrease={() => { cartContext.removeItem(item.id) }}
                />
            ))}
        </ul>
        <p className="cart-total"> {currencyFormater.format(cartTotal)} </p>
        <p className="modal-actions">
            <Button textOnly onClick={handleHideCart}>Close</Button>
            {cartContext.items.length > 0 ? (<Button onClick={handleShowCheckout}>Go to checkOut </Button>) : null}
        </p>
    </Modal>
}