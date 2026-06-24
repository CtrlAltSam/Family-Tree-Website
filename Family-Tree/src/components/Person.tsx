import { useState } from "react";
import "./Person.css";

export interface Person {
    id: number;
    name: string;
    dateOfBirth: Date;
    imageUrls?: string[];
    spouseIds?: number[];
    parentIds?: number[];
    childIds?: number[];
}

interface PersonCardProps extends Person {
    allPeople?: Person[];
}

function resolveNames(ids: number[] | undefined, allPeople: Person[]): string[] {
    if (!ids || ids.length === 0) return [];
    return ids.map((id) => allPeople.find((p) => p.id === id)?.name ?? `#${id}`);
}

export const PersonCard: React.FC<PersonCardProps> = ({ name, dateOfBirth, imageUrls, spouseIds, parentIds, childIds, allPeople = [] }) => {
    const [open, setOpen] = useState(false);

    const firstImage = imageUrls && imageUrls.length > 0 ? imageUrls[0] : null;
    const initials = name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

    const spouses = resolveNames(spouseIds, allPeople);
    const parents = resolveNames(parentIds, allPeople);
    const children = resolveNames(childIds, allPeople);

    return (
        <>
            <button className="person-circle" onClick={() => setOpen(true)} aria-label={`View ${name}`}>
                {firstImage ? (
                    <img src={firstImage} alt={name} className="person-circle-img" />
                ) : (
                    <span className="person-circle-initials">{initials}</span>
                )}
            </button>

            {open && (
                <div className="person-modal-overlay" onClick={() => setOpen(false)}>
                    <div className="person-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="person-modal-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>

                        {firstImage && (
                            <img src={firstImage} alt={name} className="person-modal-hero" />
                        )}

                        <h2 className="person-modal-name">{name}</h2>
                        <p className="person-modal-dob">
                            {new Date(dateOfBirth).toLocaleDateString(undefined, {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>

                        {spouses.length > 0 && (
                            <div className="person-modal-relations">
                                <span className="person-modal-relation-label">Spouse{spouses.length > 1 ? 's' : ''}</span>
                                <ul>{spouses.map((s) => <li key={s}>{s}</li>)}</ul>
                            </div>
                        )}

                        {parents.length > 0 && (
                            <div className="person-modal-relations">
                                <span className="person-modal-relation-label">Parent{parents.length > 1 ? 's' : ''}</span>
                                <ul>{parents.map((p) => <li key={p}>{p}</li>)}</ul>
                            </div>
                        )}

                        {children.length > 0 && (
                            <div className="person-modal-relations">
                                <span className="person-modal-relation-label">Child{children.length > 1 ? 'ren' : ''}</span>
                                <ul>{children.map((c) => <li key={c}>{c}</li>)}</ul>
                            </div>
                        )}

                        {imageUrls && imageUrls.length > 1 && (
                            <div className="person-modal-gallery">
                                {imageUrls.slice(1).map((url, i) => (
                                    <img key={i} src={url} alt={`${name} photo ${i + 2}`} className="person-modal-gallery-img" />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}