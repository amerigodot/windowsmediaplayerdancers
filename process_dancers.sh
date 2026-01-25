#!/bin/bash

DANCERS=("Shermin" "Amanda" "Cobey" "Daniel" "Jarvis" "Jerome" "Seth" "Wade")

for name in "${DANCERS[@]}"; do
  # Determine file extension/case
  # Check if .Da2 exists (some might be lowercase .da2)
  if [ -f "All dancers/${name}_L.Da2" ]; then
    DA_FILE="All dancers/${name}_L.Da2"
  elif [ -f "All dancers/${name}_L.da2" ]; then
    DA_FILE="All dancers/${name}_L.da2"
  else
    echo "Could not find dance file for $name"
    DA_FILE=""
  fi

  if [ -f "All dancers/${name}_L.dn2" ]; then
    DN_FILE="All dancers/${name}_L.dn2"
  elif [ -f "All dancers/${name}_L.Dn2" ]; then
    DN_FILE="All dancers/${name}_L.Dn2"
  else
     echo "Could not find idle file for $name"
     DN_FILE=""
  fi
  
  lower_name=$(echo "$name" | tr '[:upper:]' '[:lower:]')

  # Apply colorkey filter for transparency (assuming black background)
  # -vf "colorkey=0x000000:0.05:0.1,format=yuva420p"
  
  if [ ! -z "$DA_FILE" ] && [ ! -z "$DN_FILE" ]; then
    echo "Processing $name (Merging Color + Mask)..."
    # Merging DN (Color) with DA (Mask)
    # [1:v] extracts mask, format=gray makes it grayscale luma
    # [0:v][alpha]alphamerge combines them
    # We output to _idle.webm as the main file
    # We explicitly map streams to ensure we get the right ones
    ffmpeg -y -hide_banner -loglevel error \
      -i "$DN_FILE" -i "$DA_FILE" \
      -filter_complex "[1:v]format=gray[alpha];[0:v][alpha]alphamerge" \
      -c:v libvpx-vp9 -b:v 1000k -deadline realtime -cpu-used 4 \
      "public/dancers/${lower_name}_idle.webm"
      
      # We duplicate it for 'dance' too since we are just looping one video now
      cp "public/dancers/${lower_name}_idle.webm" "public/dancers/${lower_name}_dance.webm"
  else
      echo "Missing one of the files for $name (DN: $DN_FILE, DA: $DA_FILE)"
  fi
done

wait
echo "All done!"
