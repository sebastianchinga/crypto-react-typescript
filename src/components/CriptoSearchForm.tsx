import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { currencies } from "../data"
import { useCryptoStore } from "../store"
import type { Pair } from "../types";
import ErrorMessage from "./ErrorMessage";

export default function CriptoSearchForm() {

    const { cryptocurrencies, fetchData } = useCryptoStore();
    const [pair, setPair] = useState<Pair>({
        currency: '',
        criptocurrency: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setPair({...pair, 
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (Object.values(pair).includes("")) {
            setError('Todos los campos son obligatorios')
            return;
        }
        setError('')
        // Consultar api
        fetchData(pair)
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            {error && <ErrorMessage>{error}</ErrorMessage>}
            <div className="field">
                <label htmlFor="currency">Moneda:</label>
                <select
                    onChange={handleChange}
                    name="currency"
                    id="currency"
                    value={pair.currency}
                >
                    <option value="">--Seleccione--</option>
                    {currencies.map(currency => (
                        <option
                            value={currency.code}
                            key={currency.code}
                        >
                            {currency.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="field">
                <label htmlFor="criptocurrency">Criptomoneda:</label>
                <select
                    onChange={handleChange}
                    name="criptocurrency"
                    id="criptocurrency"
                    value={pair.criptocurrency}
                >
                    <option value="">--Seleccione--</option>
                    {cryptocurrencies.map(crypto => (
                        <option
                            value={crypto.CoinInfo.Name}
                            key={crypto.CoinInfo.FullName}
                        >
                            {crypto.CoinInfo.FullName}
                        </option>
                    ))}
                </select>
            </div>

            <input type="submit" value="Cotizar" />
        </form>
    )
}
