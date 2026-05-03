package com.ecole.gestionvisites.entity.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum Departement {
    INFORMATIQUE("informatique"),
    MECATRONIQUE("mecantronique"),
    INFOTRONIQUE("infotronique"),
    MECANIQUE("mecanique");

    private final String value;

    Departement(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static Departement fromValue(String v) {
        if (v == null)
            return null;
        String s = v.trim().toLowerCase();
        for (Departement d : values()) {
            if (d.value.equals(s) || d.name().equalsIgnoreCase(s))
                return d;
        }
        throw new IllegalArgumentException("Unknown departement: " + v);
    }
}
