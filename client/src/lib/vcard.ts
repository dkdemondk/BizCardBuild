interface VCardData {
  firstName: string;
  lastName: string;
  position: string;
  phone: string;
  email: string;
}

export function generateVCard(data: VCardData): string {
  const vCardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${data.firstName} ${data.lastName}`,
    `N:${data.lastName};${data.firstName};;;`,
    `TITLE:${data.position}`,
    `TEL:${data.phone}`,
    `EMAIL:${data.email}`,
    'END:VCARD'
  ];

  return vCardLines.join('\r\n');
}
