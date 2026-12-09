import React, { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const ClinicMarkerWithInfo: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={() => setInfoOpen(true)}
        title={CLINIC_INFO.name}
      >
        <Pin
          background="#FB3640"
          borderColor="#0A2463"
          glyphColor="#FFFFFF"
          scale={1.25}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0A2463] font-sans">
            <p className="font-display font-bold text-sm text-[#0A2463]">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-[#605F5E] mt-1 leading-relaxed">
              {CLINIC_INFO.addressLine1}
              <br />
              {CLINIC_INFO.addressLine2}
            </p>
            <p className="text-xs text-[#0A2463] font-medium mt-1.5 tabular-nums">
              {CLINIC_INFO.phone}
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2463] underline decoration-[#01BEFE] underline-offset-2 mt-2"
            >
              Open Directions
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const ClinicMap: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="w-full h-[420px] rounded-2xl bg-[#0A2463] text-[#EBEEEB] flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-10 h-10 text-[#01BEFE] mb-3" />
        <p className="font-display text-lg font-semibold text-white">
          {CLINIC_INFO.name}
        </p>
        <p className="text-sm text-[#EBEEEB]/80 mt-1 max-w-sm">
          {CLINIC_INFO.fullAddress}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#01BEFE] text-[#0A2463] font-display text-sm font-semibold"
        >
          View Location on Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="w-full h-[420px] rounded-2xl overflow-hidden border border-[#0A2463]/12 bg-[#EBEEEB]">
      <APIProvider apiKey={apiKey} libraries={['marker']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={CLINIC_INFO.coordinates}
          defaultZoom={15}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          <ClinicMarkerWithInfo />
        </GoogleMap>
      </APIProvider>
    </div>
  );
};
