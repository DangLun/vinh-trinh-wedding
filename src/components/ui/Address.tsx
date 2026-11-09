import { Fragment } from "react";

/**
 * Địa chỉ chỉ xuống dòng ở dấu phẩy: "183B ấp Tây, xã Tân Thạnh, tỉnh Đồng Tháp" không bị
 * tách thành "tỉnh Đồng / Tháp" khi cột hẹp.
 */
export function Address({ value }: { value: string }) {
  const parts = value.split(", ");
  return parts.map((part, i) => (
    <Fragment key={part}>
      <span className="whitespace-nowrap">
        {part}
        {i < parts.length - 1 && ","}
      </span>
      {i < parts.length - 1 && " "}
    </Fragment>
  ));
}
