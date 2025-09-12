import React from "react";
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

interface SkillCardProps extends TouchableOpacityProps {
  title: string;
}

export function SkillCard({ title, ...rest }: SkillCardProps) {
  return (
     <TouchableOpacity
          activeOpacity={0.7}
          style={styles.buttonSkills}
          {...rest}
        >
          <Text style={styles.textSkill}>{title}</Text>
      </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
    buttonSkills: {
    backgroundColor: "#1F1E25",
    padding: 15,
    borderRadius: 50,
    alignItems: "center",
    marginVertical: 10,
  },
  textSkill: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    alignSelf: "center",
  },
});