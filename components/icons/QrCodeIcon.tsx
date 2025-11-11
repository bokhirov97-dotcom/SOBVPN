import React from 'react';

// This is a placeholder icon that looks like a QR code.
// In a real implementation, you would generate a real QR code SVG from the subscription link.
export const QrCodeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        viewBox="0 0 25 25"
        shapeRendering="crispEdges"
        {...props}
    >
        <path fill="currentColor" d="M0 0h7v7H0z M2 2h3v3H2z" />
        <path fill="currentColor" d="M0 18h7v7H0z M2 20h3v3H2z" />
        <path fill="currentColor" d="M18 0h7v7h-7z M20 2h3v3h-3z" />
        <path fill="currentColor" d="M9 1h1v1H9z M11 1h1v1h-1z M13 1h1v1h-1z M15 1h1v1h-1z M8 2h1v1H8z M12 2h1v1h-1z M16 2h1v1h-1z M9 3h1v1H9z M11 3h1v1h-1z M13 3h1v1h-1z M15 3h1v1h-1z M10 4h1v1h-1z M12 4h1v1h-1z M14 4h1v1h-1z M8 5h1v1H8z M11 5h1v1h-1z M15 5h1v1h-1z M9 6h1v1H9z M13 6h1v1h-1z M15 6h1v1h-1z M16 6h1v1h-1z M8 8h1v1H8z M10 8h1v1h-1z M12 8h1v1h-1z M14 8h1v1h-1z M16 8h1v1h-1z M18 8h1v1h-1z M20 8h1v1h-1z M22 8h1v1h-1z M24 8h1v1h-1z M1 9h1v1H1z M3 9h1v1H3z M5 9h1v1H5z M7 9h1v1H7z M9 9h1v1H9z M11 9h1v1h-1z M13 9h1v1h-1z M15 9h1v1h-1z M17 9h1v1h-1z M19 9h1v1h-1z M21 9h1v1h-1z M23 9h1v1h-1z M0 10h1v1H0z M2 10h1v1H2z M4 10h1v1H4z M6 10h1v1H6z M8 10h1v1H8z M10 10h1v1h-1z M12 10h1v1h-1z M14 10h1v1h-1z M16 10h1v1h-1z M18 10h1v1h-1z M20 10h1v1h-1z M22 10h1v1h-1z M2 11h1v1H2z M5 11h1v1H5z M7 11h1v1H7z M9 11h1v1H9z M11 11h1v1h-11z M13 11h1v1h-1z M15 11h1v1h-1z M17 11h1v1h-1z M19 11h1v1h-1z M21 11h1v1h-1z M23 11h1v1h-1z M0 12h1v1H0z M4 12h1v1H4z M6 12h1v1H6z M8 12h1v1H8z M10 12h1v1h-1z M12 12h1v1h-1z M14 12h1v1h-1z M16 12h1v1h-1z M18 12h1v1h-1z M20 12h1v1h-1z M22 12h1v1h-1z M24 12h1v1h-1z M1 13h1v1H1z M3 13h1v1H3z M5 13h1v1H5z M7 13h1v1H7z M9 13h1v1H9z M11 13h1v1h-1z M13 13h1v1h-1z M15 13h1v1h-1z M17 13h1v1h-1z M19 13h1v1h-1z M21 13h1v1h-1z M23 13h1v1h-1z M8 14h1v1H8z M10 14h1v1h-1z M12 14h1v1h-1z M14 14h1v1h-1z M16 14h1v1h-1z M18 14h1v1h-1z M20 14h1v1h-1z M22 14h1v1h-1z M24 14h1v1h-1z M1 15h1v1H1z M3 15h1v1H3z M5 15h1v1H5z M7 15h1v1H7z M9 15h1v1H9z M11 15h1v1h-1z M13 15h1v1h-1z M15 15h1v1h-1z M17 15h1v1h-1z M19 15h1v1h-1z M21 15h1v1h-1z M23 15h1v1h-1z M0 16h1v1H0z M2 16h1v1H2z M4 16h1v1H4z M6 16h1v1H6z M8 16h1v1H8z M10 16h1v1h-1z M12 16h1v1h-1z M14 16h1v1h-1z M16 16h1v1h-1z M18 16h1v1h-1z M20 16h1v1h-1z M22 16h1v1h-1z M8 18h1v1H8z M12 18h1v1h-1z M16 18h1v1h-1z M18 18h1v1h-1z M22 18h1v1h-1z M9 19h1v1H9z M11 19h1v1h-1z M13 19h1v1h-1z M15 19h1v1h-1z M20 19h1v1h-1z M24 19h1v1h-1z M10 20h1v1h-1z M12 20h1v1h-1z M14 20h1v1h-1z M16 20h1v1h-1z M18 20h1v1h-1z M21 20h1v1h-1z M23 20h1v1h-1z M8 21h1v1H8z M11 21h1v1h-1z M13 21h1v1h-1z M15 21h1v1h-1z M17 21h1v1h-1z M19 21h1v1h-1z M22 21h1v1h-1z M24 21h1v1h-1z M9 22h1v1H9z M10 22h1v1h-1z M13 22h1v1h-1z M16 22h1v1h-1z M20 22h1v1h-1z M23 22h1v1h-1z M11 23h1v1h-1z M12 23h1v1h-1z M15 23h1v1h-1z M18 23h1v1h-1z M19 23h1v1h-1z M21 23h1v1h-1z M24 23h1v1h-1z M8 24h1v1H8z M10 24h1v1h-1z M14 24h1v1h-1z M17 24h1v1h-1z M20 24h1v1h-1z M22 24h1v1h-1z" />
    </svg>
);