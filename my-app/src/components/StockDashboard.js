import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Table, Alert, Spinner } from "react-bootstrap";
import NavbarComponent from "./NavbarComponent";

const SYMBOLS = [
  "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA",
  "NVDA", "META", "NFLX", "BABA", "INTC",
  "JPM", "V", "WMT", "DIS", "PYPL",
  "ADBE", "CRM", "ORCL", "CSCO", "T"
]; // expanded to 20 stocks
const FINNHUB_API_KEY = "API_KEY"; // replace with your Finnhub API key

export default function StockDashboard() {
  const [quotes, setQuotes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQuotes = async () => {
      setLoading(true);
      setError("");
      try {
        const results = await Promise.all(
          SYMBOLS.map((sym) =>
            axios.get(`https://finnhub.io/api/v1/quote`, {
              params: {
                symbol: sym,
                token: FINNHUB_API_KEY,
              },
            })
          )
        );

        const data = {};
        results.forEach((res, index) => {
          const quote = res.data;
          if (quote && quote.c) { // c = current price in Finnhub
            data[SYMBOLS[index]] = {
              price: parseFloat(quote.c),
              change: parseFloat(quote.d), // d = change in price
              pct: ((quote.dp || 0) + "%"), // dp = percent change
            };
          }
        });

        setQuotes(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load stock data. Please check your API key or try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  if (loading) return <Spinner animation="border" className="mt-5" />;
  if (error) return <Alert variant="danger" className="mt-5">{error}</Alert>;

  return (
    <div>
      <NavbarComponent />
      <Container className="mt-4">
        <h3>Live Stock Quotes</h3>
        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Price</th>
              <th>Change</th>
              <th>% Change</th>
            </tr>
          </thead>
          <tbody>
            {SYMBOLS.map((sym) => {
              const q = quotes[sym];
              return (
                <tr key={sym}>
                  <td>{sym}</td>
                  <td>{q ? q.price.toFixed(2) : "-"}</td>
                  <td className={q && q.change >= 0 ? "text-success" : "text-danger"}>
                    {q ? q.change.toFixed(2) : "-"}
                  </td>
                  <td className={q && q.pct.startsWith("-") ? "text-danger" : "text-success"}>
                    {q ? q.pct : "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Container>
    </div>
  );
}