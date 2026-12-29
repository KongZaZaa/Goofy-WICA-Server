export enum StatUnits {
	Temperature,
	RH,
	Pressure,
}

export function getUnitText(unit: StatUnits): string {
	const conversion: Record<StatUnits, string> = {
		[StatUnits.Temperature]: "°C",
		[StatUnits.RH]: "%",
		[StatUnits.Pressure]: "mb",
	}

	return conversion[unit];
}