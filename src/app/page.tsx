'use client';
import axios from 'axios';
import { useEffect, useState } from 'react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Preloader from '../components/Preloader';
import toast from 'react-hot-toast';
import { GrUpdate } from 'react-icons/gr';

export default function Home() {
  const [data, setData] = useState([]);
  const [isLoader, setIsLoader] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const resAxios = await axios(
          'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1'
        );

        const formatted = resAxios.data.prices.map(
          ([timestamp, price]: [number, number]) => ({
            time: new Date(timestamp).toLocaleString([], {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            }),
            price: Number(price.toFixed(3)),
          })
        );

        setData(formatted);
      } catch (error) {
        toast.error(`Error fetching Bitcoin data:${error}`);
      } finally {
        setIsLoader(false);
      }
    }

    fetchData();
  }, []);

  async function updateCourse() {
    try {
      const resAxios = await axios(
        'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1'
      );

      const formatted = resAxios.data.prices.map(
        ([timestamp, price]: [number, number]) => ({
          time: new Date(timestamp).toLocaleString([], {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
          }),
          price: Number(price.toFixed(3)),
        })
      );

      setIsLoader(true);

      setData(formatted);
    } catch (error) {
      toast.error(`Error fetching Bitcoin data:${error}`);
    } finally {
      setIsLoader(false);
    }
  }
  return (
    <div className="relative">
      <h1 className="mb-[50px] text-[30px]">Bitcoin exchange</h1>
      <button
        className="cursor-pointer border rounded-[5px] mb-[50px]  p-[5px] transition-transform duration-300 hover:scale-110 flex items-center gap-2.5"
        type="button"
        onClick={updateCourse}
      >
        <GrUpdate /> Update course
      </button>
      {data && (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" domain={['dataMin - 100', 'dataMax + 100']} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}

      {isLoader && <Preloader />}
    </div>
  );
}
