"use client";

import React, { useState } from "react";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_API_URL || "https://tinylink-back.onrender.com";

type UrlItem = {
  id: number;
  original_url: string;
  short_url: string;
  label: string;
  clicks: number;
  created_at: string;
};

export default function Dashboard() {
  const [urls, setUrls] = useState<UrlItem[]>([]);
  const [label, setLabel] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [loading, setLoading] = useState(false);

  //for load all urls
  const loadUrls = async () => {
    try {
      const res = await axios.get(`${API}/api/links`);
      setUrls(res.data);
    } catch (err) {
      console.error("Load URLs:", err);
    }
  };

  //for create sort url
  const createShortUrl = async () => {
    if (!originalUrl) return alert("Enter a URL");

    setLoading(true);

    try {
      await axios.post(`${API}/api/links`, {
        original_url: originalUrl,
        label,
      });

      setOriginalUrl("");
      setLabel("");

      loadUrls();
    } catch (err) {
      console.log("Create Error:", err);
      alert("Failed to create short URL");
    }

    setLoading(false);
  };

  //for delete api
  const deleteUrl = async (code: string) => {
    try {
      await axios.delete(`${API}/api/links/${code}`);
      loadUrls();
    } catch (err) {
      console.log("Delete Error:", err);
      alert("Failed to delete");
    }
  };

  const openOriginal = (code: string) => {
    window.open(`${API}/api/links/${code}`, "_blank");
  };
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white shadow p-5 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-3">Shorten Your URL</h2>

        <input
          className="border p-2 w-full rounded mb-3"
          placeholder="Enter original URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
        />

        <input
          className="border p-2 w-full rounded mb-4"
          placeholder="Label (optional)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />

        <button
          onClick={createShortUrl}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
        >
          {loading ? "Creating..." : "Create Short URL"}
        </button>
      </div>

      {/* table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full table-auto border">
          <thead className="bg-gray-100 text-sm">
            <tr>
              <th className="p-3 border">Label</th>
              <th className="p-3 border w-[350px]">Original URL</th>
              <th className="p-3 border">Short URL</th>
              <th className="p-3 border">Clicks</th>
              <th className="p-3 border">Created At</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {urls.map((item) => (
              <tr key={item.id} className="text-center text-sm">
                <td className="p-3 border">{item.label}</td>

                <td className="p-3 border max-w-[350px] truncate">
                  {item.original_url}
                </td>

                <td
                  className="p-3 border text-blue-600 underline cursor-pointer"
                  onClick={() => openOriginal(item.short_url)}
                >
                  {item.short_url}
                </td>

                <td className="p-3 border">{item.clicks}</td>

                <td className="p-3 border">
                  {new Date(item.created_at).toLocaleString()}
                </td>

                <td className="p-3 border">
                  <button
                    onClick={() => deleteUrl(item.short_url)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {urls.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-gray-500">
                  No URLs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
