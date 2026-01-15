'use client'

import { useState, useEffect } from 'react'
import QRCode from 'qrcode'

export default function Home() {
  const [ssid, setSsid] = useState('')
  const [password, setPassword] = useState('')
  const [encryption, setEncryption] = useState('WPA')
  const [hidden, setHidden] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [showQR, setShowQR] = useState(false)

  const generateQRCode = async () => {
    if (!ssid || !password) {
      alert('Please enter both SSID and password')
      return
    }

    const wifiString = `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden ? 'true' : 'false'};;`

    try {
      const url = await QRCode.toDataURL(wifiString, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      setQrCodeUrl(url)
      setShowQR(true)
    } catch (err) {
      console.error('Error generating QR code:', err)
      alert('Failed to generate QR code')
    }
  }

  return (
    <div className="container">
      <h1>WiFi Password Sharing</h1>

      <div className="form-group">
        <label htmlFor="ssid">Network Name (SSID)</label>
        <input
          id="ssid"
          type="text"
          placeholder="Enter WiFi network name"
          value={ssid}
          onChange={(e) => setSsid(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="text"
          placeholder="Enter WiFi password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="encryption">Encryption Type</label>
        <select
          id="encryption"
          value={encryption}
          onChange={(e) => setEncryption(e.target.value)}
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">None</option>
        </select>
      </div>

      <div className="form-group">
        <div className="checkbox-group">
          <input
            id="hidden"
            type="checkbox"
            checked={hidden}
            onChange={(e) => setHidden(e.target.checked)}
          />
          <label htmlFor="hidden" style={{ marginBottom: 0 }}>Hidden Network</label>
        </div>
      </div>

      <button onClick={generateQRCode}>
        Generate QR Code
      </button>

      {showQR && (
        <div className="qr-section">
          <h2 style={{ marginBottom: '10px', color: '#333' }}>Scan to Connect</h2>
          <div className="qr-code">
            <img src={qrCodeUrl} alt="WiFi QR Code" />
          </div>
          <div className="password-display">
            <div><strong>Network:</strong> {ssid}</div>
            <div><strong>Password:</strong> {password}</div>
          </div>
          <p className="info-text">
            Scan this QR code with your phone camera to connect automatically
          </p>
        </div>
      )}
    </div>
  )
}
