
export interface PlantProperty {
    name: string;
    value: string;
}

export interface PlantInfo {
    isPlant: boolean;
    plantName: string;
    description: string;
    properties: PlantProperty[];
    error?: string;
}
